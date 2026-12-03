import { useState } from 'react';
import { toast } from 'sonner';
import api from '../../api/axiosClient.js';
import { useAuth } from '../../context/useAuth.js';

export default function ApplyJobModal({ job, onClose, onApplied }) {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!file) return toast.error('Vui lòng chọn CV của bạn.');
    if (file.size > 5 * 1024 * 1024) return toast.error('CV không được vượt quá 5 MB.');
    setSubmitting(true);
    const formData = new FormData();
    formData.append('jobId', job._id);
    formData.append('file', file);
    formData.append('coverLetter', coverLetter.trim());
    try {
      await api.post('/applications', formData);
      toast.success('Ứng tuyển thành công!');
      onApplied();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Không thể gửi hồ sơ. Vui lòng thử lại.');
    } finally { setSubmitting(false); }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="apply-title" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div><h2 id="apply-title" className="text-xl font-bold text-slate-900">Ứng tuyển công việc</h2><p className="mt-1 text-sm text-slate-600">{job.title} · {job.companyName}</p></div>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-lg px-3 py-1 text-slate-500 hover:bg-slate-100">✕</button>
        </div>
        <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm"><p><strong>Sinh viên:</strong> {user?.name}</p><p className="mt-1"><strong>Email:</strong> {user?.email}</p><p className="mt-1"><strong>Số điện thoại:</strong> {user?.phone || 'Chưa cập nhật'}</p></div>
        <form className="mt-5 space-y-4" onSubmit={submit}>
          <div><label htmlFor="application-cv" className="mb-1 block text-sm font-medium text-slate-800">CV (PDF, DOC, DOCX) <span className="text-red-600">*</span></label><input id="application-cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required onChange={(event) => setFile(event.target.files?.[0] || null)} className="block w-full rounded-lg border border-slate-300 p-2 text-sm"/><p className="mt-1 text-xs text-slate-500">Dung lượng tối đa 5 MB.</p></div>
          <div><label htmlFor="cover-letter" className="mb-1 block text-sm font-medium text-slate-800">Thư giới thiệu</label><textarea id="cover-letter" rows="5" maxLength={3000} value={coverLetter} onChange={(event) => setCoverLetter(event.target.value)} placeholder="Giới thiệu ngắn về bản thân và lý do bạn phù hợp với vị trí này…" className="w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-blue-500 focus:outline-none"/><p className="text-right text-xs text-slate-500">{coverLetter.length}/3000</p></div>
          <div className="flex justify-end gap-3 border-t pt-4"><button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Hủy</button><button type="submit" disabled={submitting} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{submitting ? 'Đang gửi…' : 'Gửi hồ sơ'}</button></div>
        </form>
      </section>
    </div>
  );
}
