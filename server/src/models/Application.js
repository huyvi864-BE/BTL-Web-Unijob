import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
  applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  applicantName: { type: String, required: true, trim: true },
  applicantEmail: { type: String, required: true, trim: true },
  applicantPhone: { type: String, default: '' },
  university: { type: String, default: '' },
  major: { type: String, default: '' },
  cvUrl: { type: String, required: true },
  cvOriginalName: { type: String, required: true },
  coverLetter: { type: String, trim: true, maxlength: 3000, default: '' },
  status: { type: String, enum: ['pending', 'reviewing', 'accepted', 'rejected'], default: 'pending', index: true },
}, { timestamps: true, collection: 'applications' });

applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

export default mongoose.model('Application', applicationSchema);
