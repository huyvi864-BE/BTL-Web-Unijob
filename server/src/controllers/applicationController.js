import mongoose from 'mongoose';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import StudentProfile from '../models/StudentProfile.js';
import { HttpError } from '../middlewares/errorMiddleware.js';
import { removeApplicationUpload } from '../middlewares/applicationUpload.js';

const statusValues = new Set(['pending', 'reviewing', 'accepted', 'rejected']);
const publicOrigin = (req) => `${req.protocol}://${req.get('host')}`;

export async function createApplication(req, res) {
  const upload = req.applicationUpload;
  let applicationCreated = false;

  try {
    const jobId = req.body?.jobId;

    if (!mongoose.isObjectIdOrHexString(jobId)) {
      throw new HttpError(400, 'INVALID_JOB', 'Tin tuyển dụng không hợp lệ.');
    }

    const job = await Job.findById(jobId);
    if (!job) {
      throw new HttpError(404, 'JOB_NOT_FOUND', 'Không tìm thấy tin tuyển dụng.');
    }
    if (job.status !== 'active') {
      throw new HttpError(400, 'JOB_CLOSED', 'Tin tuyển dụng đã đóng.');
    }
    if (job.deadline && new Date(job.deadline).getTime() < Date.now()) {
      throw new HttpError(400, 'JOB_EXPIRED', 'Đã hết hạn ứng tuyển.');
    }

    const existing = await Application.exists({
      job: job._id,
      applicant: req.user.id,
    });
    if (existing) {
      throw new HttpError(409, 'ALREADY_APPLIED', 'Bạn đã ứng tuyển công việc này.');
    }

    const profile = await StudentProfile.findOne({ user: req.user.id }).lean();

    const application = await Application.create({
      job: job._id,
      applicant: req.user.id,
      applicantName: req.user.name,
      applicantEmail: req.user.email,
      applicantPhone: req.user.phone || '',
      university: profile?.university || '',
      major: profile?.major || '',
      ...upload,
    });

    applicationCreated = true;
    res.status(201).json({ success: true, data: application });
  } catch (error) {
    if (!applicationCreated && upload?.cvUrl) {
      try {
        await removeApplicationUpload(upload.cvUrl);
      } catch (cleanupError) {
        console.error('Không thể xóa CV upload tạm:', cleanupError.message);
      }
    }

    if (error.code === 11000) {
      throw new HttpError(409, 'ALREADY_APPLIED', 'Bạn đã ứng tuyển công việc này.');
    }

    throw error;
  }
}

export async function getMyApplications(req, res) {
  const applications = await Application.find({ applicant: req.user.id })
    .populate('job', 'title companyName location jobType')
    .sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: applications.map((item) => ({ ...item, cvUrl: `${publicOrigin(req)}${item.cvUrl}` })) });
}

export async function withdrawApplication(req, res) {
  const application = await Application.findOne({ _id: req.params.id, applicant: req.user.id });
  if (!application) throw new HttpError(404, 'APPLICATION_NOT_FOUND', 'Không tìm thấy đơn ứng tuyển.');
  if (application.status !== 'pending') throw new HttpError(400, 'WITHDRAW_NOT_ALLOWED', 'Chỉ có thể rút đơn đang chờ duyệt.');
  const cvUrl = application.cvUrl;
  await application.deleteOne();
  await removeApplicationUpload(cvUrl);
  res.json({ success: true, message: 'Đã rút đơn ứng tuyển.' });
}

export async function getJobApplications(req, res) {
  const job = await Job.findById(req.params.jobId).lean();
  if (!job) throw new HttpError(404, 'JOB_NOT_FOUND', 'Không tìm thấy tin tuyển dụng.');
  if (String(job.employer) !== req.user.id) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền xem ứng viên của tin này.');
  const applications = await Application.find({ job: job._id })
    .sort({ createdAt: -1 }).lean();
  const profiles = await StudentProfile.find({ user: { $in: applications.map((item) => item.applicant) } }).lean();
  const profilesByUser = new Map(profiles.map((profile) => [String(profile.user), profile]));
  res.json({ success: true, data: applications.map((item) => ({
    ...item,
    cvUrl: `${publicOrigin(req)}${item.cvUrl}`,
    studentProfile: profilesByUser.get(String(item.applicant)) || null,
  })) });
}

export async function updateApplicationStatus(req, res) {
  const { status } = req.body || {};
  if (!statusValues.has(status)) throw new HttpError(400, 'INVALID_STATUS', 'Trạng thái đơn ứng tuyển không hợp lệ.');
  const application = await Application.findById(req.params.id);
  if (!application) throw new HttpError(404, 'APPLICATION_NOT_FOUND', 'Không tìm thấy đơn ứng tuyển.');
  const job = await Job.findById(application.job).select('employer');
  if (!job || String(job.employer) !== req.user.id) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền cập nhật đơn này.');

  const allowedNext = { pending: ['reviewing'], reviewing: ['accepted', 'rejected'], accepted: [], rejected: [] };
  if (application.status !== status && !allowedNext[application.status]?.includes(status)) {
    throw new HttpError(400, 'INVALID_STATUS_TRANSITION', 'Không thể chuyển sang trạng thái này.');
  }
  application.status = status;
  await application.save();
  res.json({ success: true, data: application });
}
