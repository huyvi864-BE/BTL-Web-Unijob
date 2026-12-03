import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import useApplicationStore from '../../store/applicationStore.js';

const STATUS = {
  pending: { label: 'Chờ duyệt', style: 'bg-amber-50 text-amber-800 border-amber-200' },
  reviewing: { label: 'Đang xem xét', style: 'bg-blue-50 text-blue-800 border-blue-200' },
  accepted: { label: 'Đã chấp nhận', style: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  rejected: { label: 'Từ chối', style: 'bg-rose-50 text-rose-800 border-rose-200' },
};

export default function StudentApplicationsPage() {
  const { applications, isLoading, error, fetchMyApplications, withdrawApplication } = useApplicationStore();
  const [filter, setFilter] = useState('all');
  useEffect(() => { fetchMyApplications(); }, [fetchMyApplications]);
  const counts = useMemo(() => applications.reduce((result, item) => { result[item.status] = (result[item.status] || 0) + 1; return result; }, {}), [applications]);
  const visible = filter === 'all' ? applications : applications.filter((item) => item.status === filter);
  async function withdraw(application) {
    if (!window.confirm(`Bạn muốn rút đơn ứng tuyển vị trí “${application.job?.title || 'này'}”?`)) return;
    const result = await withdrawApplication(application._id);
    if (result.success) toast.success('Đã rút đơn ứng tuyển.'); else toast.error(result.message);
  }
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6"><p className="text-sm font-medium text-blue-700">HỒ SƠ CỦA BẠN</p><h1 className="mt-1 text-2xl font-bold text-slate-900">Đơn ứng tuyển đã gửi</h1><p className="mt-2 text-sm text-slate-600">Theo dõi tiến độ và quản lý các cơ hội nghề nghiệp của bạn.</p></div>
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[['all','Tổng số đơn',applications.length],['pending','Chờ duyệt',counts.pending || 0],['accepted','Chấp nhận',counts.accepted || 0],['rejected','Từ chối',counts.rejected || 0]].map(([key,label,count]) => <button key={key} type="button" onClick={() => setFilter(key)} className={`rounded-xl border bg-white p-4 text-left shadow-sm ${filter === key ? 'border-blue-400 ring-2 ring-blue-100' : 'border-slate-200'}`}><span className="block text-sm text-slate-500">{label}</span><strong className="mt-1 block text-2xl text-slate-900">{count}</strong></button>)}</div>
      <div className="mb-4 flex flex-wrap gap-2">{[['all','Tất cả'],['pending','Chờ duyệt'],['reviewing','Đang xem xét'],['accepted','Đã chấp nhận'],['rejected','Từ chối']].map(([key,label]) => <button key={key} type="button" onClick={() => setFilter(key)} className={`rounded-full border px-3 py-1.5 text-sm ${filter === key ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white text-slate-700'}`}>{label}</button>)}</div>
      {error && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {isLoading ? <p className="rounded-xl bg-white p-8 text-center text-slate-500">Đang tải đơn ứng tuyển…</p> : visible.length === 0 ? <div className="rounded-xl border border-slate-200 bg-white p-10 text-center"><h2 className="font-semibold text-slate-900">{applications.length ? 'Không có đơn ở trạng thái này' : 'Bạn chưa ứng tuyển công việc nào'}</h2><p className="mt-2 text-sm text-slate-500">Khám phá các cơ hội việc làm phù hợp với bạn.</p><Link to="/" className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Tìm việc làm</Link></div> : <div className="space-y-4">{visible.map((application) => { const status = STATUS[application.status] || STATUS.pending; return <article key={application._id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><Link to={application.job?._id ? `/jobs/${application.job._id}` : '/'} className="text-lg font-semibold text-slate-900 hover:text-blue-700">{application.job?.title || 'Tin tuyển dụng không còn tồn tại'}</Link><p className="mt-1 text-sm text-slate-600">{application.job?.companyName || '—'}{application.job?.location ? ` · ${application.job.location}` : ''}</p><p className="mt-2 text-xs text-slate-500">Đã nộp {new Date(application.createdAt).toLocaleDateString('vi-VN')}</p></div><span className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold ${status.style}`}>{status.label}</span></div><div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4"><a href={application.cvUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-700 underline">Xem CV đã nộp ({application.cvOriginalName})</a>{application.status === 'pending' && <button type="button" onClick={() => withdraw(application)} className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-50">Rút đơn</button>}</div>{application.coverLetter && <details className="mt-3 text-sm"><summary className="cursor-pointer font-medium text-slate-700">Thư giới thiệu</summary><p className="mt-2 whitespace-pre-wrap text-slate-600">{application.coverLetter}</p></details>}</article>; })}</div>}
    </section>
  );
}
