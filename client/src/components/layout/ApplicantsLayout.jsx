import { useEffect, useState } from "react";
import { Link, Navigate, Outlet, useParams } from "react-router";
import api from "../../api/axiosClient.js";
import { useAuth } from "../../context/useAuth.js";

export default function ApplicantsLayout() {
  const { user } = useAuth();
  const { jobId } = useParams();
  const ownerId = user.id;
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({
    ownerId: null,
    jobs: [],
    loading: true,
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadJobs() {
      try {
        const response = await api.get("/jobs/employer/me", {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (!Array.isArray(response.data.data)) {
          throw new Error("Invalid job list");
        }
        setResult({
          ownerId,
          jobs: response.data.data.filter((job) => job && typeof job._id === "string"),
          loading: false,
          error: "",
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        setResult({
          ownerId,
          jobs: [],
          loading: false,
          error: error.response?.data?.error?.message
            || "Không thể tải tin tuyển dụng để duyệt ứng viên. Vui lòng thử lại.",
        });
      }
    }

    loadJobs();
    return () => controller.abort();
  }, [ownerId, attempt]);

  function reviewPath(id) {
    return `/employer/applicants/${encodeURIComponent(id)}`;
  }

  const currentResult = result.ownerId === ownerId;
  const loading = !currentResult || result.loading;
  const jobs = currentResult ? result.jobs : [];
  const error = currentResult ? result.error : "";
  const ownsSelectedJob = jobs.some((job) => job._id === jobId);

  if (!loading && !error && jobs.length && !jobId) {
    return <Navigate to={reviewPath(jobs[0]._id)} replace />;
  }

  if (loading || error || jobs.length === 0 || !ownsSelectedJob) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900">Duyệt ứng viên</h1>
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center">
          {loading ? (
            <p role="status" className="text-sm text-slate-600">
              Đang tải trang duyệt ứng viên…
            </p>
          ) : error ? (
            <>
              <p role="alert" className="text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={() => {
                  setResult({ ownerId, jobs: [], loading: true, error: "" });
                  setAttempt((value) => value + 1);
                }}
                className="mt-4 rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800"
              >
                Thử lại
              </button>
            </>
          ) : jobs.length === 0 ? (
            <>
              <p className="text-sm text-slate-600">
                Bạn chưa có tin tuyển dụng. Hãy đăng tin để nhận và duyệt hồ sơ ứng tuyển.
              </p>
              <Link to="/employer/jobs" className="mt-4 inline-block text-sm font-medium text-violet-700 underline">
                Quản lý tin tuyển dụng
              </Link>
            </>
          ) : (
            <>
              <p role="alert" className="text-sm text-slate-600">
                Tin tuyển dụng này không có trong danh sách của bạn.
              </p>
              <Link to="/employer/applicants" className="mt-4 inline-block text-sm font-medium text-violet-700 underline">
                Chọn tin tuyển dụng của bạn
              </Link>
            </>
          )}
        </div>
      </section>
    );
  }

  return <Outlet key={`${ownerId}:${jobId}`} />;
}
