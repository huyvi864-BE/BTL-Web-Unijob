import { create } from 'zustand';
import api from '../api/axiosClient.js';

function extractErrorMessage(err, fallback) {
  return (
    err.response?.data?.errors?.[0] ||
    err.response?.data?.message ||
    err.response?.data?.error?.message ||
    fallback
  );
}

const useJobStore = create((set, get) => ({
  jobs: [],
  myJobs: [],
  currentJob: null,
  pagination: {
    total: 0,
    page: 1,
    totalPages: 1,
  },
  filters: {
    keyword: '',
    category: '',
    location: '',
    jobType: '',
  },
  isLoading: false,
  error: null,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  resetFilters: () =>
    set({
      filters: {
        keyword: '',
        category: '',
        location: '',
        jobType: '',
      },
    }),

  fetchJobs: async (page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const { filters } = get();
      const params = { page, limit: 9 };

      if (filters.keyword.trim()) params.keyword = filters.keyword.trim();
      if (filters.category) params.category = filters.category;
      if (filters.location.trim()) params.location = filters.location.trim();
      if (filters.jobType) params.jobType = filters.jobType;

      const res = await api.get('/jobs', { params, publicRequest: true });
      set({
        jobs: res.data.data,
        pagination: res.data.pagination,
        isLoading: false,
      });
    } catch (err) {
      set({
        error: extractErrorMessage(err, 'Không thể tải danh sách việc làm'),
        isLoading: false,
      });
    }
  },

  fetchJobById: async (id) => {
    set({ isLoading: true, error: null, currentJob: null });
    try {
      const res = await api.get(`/jobs/${id}`, { publicRequest: true });
      set({ currentJob: res.data.data, isLoading: false });
    } catch (err) {
      set({
        error: extractErrorMessage(err, 'Không tìm thấy tin tuyển dụng'),
        isLoading: false,
      });
    }
  },

  fetchMyJobs: async () => {
    set({ myJobs: [], isLoading: true, error: null });
    try {
      const res = await api.get('/jobs/employer/me');
      set({ myJobs: res.data.data, isLoading: false });
    } catch (err) {
      set({
        myJobs: [],
        error: extractErrorMessage(err, 'Không thể tải danh sách tin đã đăng'),
        isLoading: false,
      });
    }
  },

  createJob: async (jobData) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post('/jobs', jobData);
      const created = res.data.data;
      set((state) => ({
        myJobs: [created, ...state.myJobs],
        jobs: created.status === 'active' ? [created, ...state.jobs] : state.jobs,
        isLoading: false,
      }));
      return { success: true, data: created };
    } catch (err) {
      const message = extractErrorMessage(err, 'Không thể đăng tin tuyển dụng');
      set({ error: message, isLoading: false });
      return { success: false, message };
    }
  },

  updateJob: async (id, jobData) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.put(`/jobs/${id}`, jobData);
      const updated = res.data.data;
      set((state) => ({
        myJobs: state.myJobs.map((job) => (job._id === id ? updated : job)),
        jobs: state.jobs.map((job) => (job._id === id ? updated : job)),
        currentJob: state.currentJob?._id === id ? updated : state.currentJob,
        isLoading: false,
      }));
      return { success: true, data: updated };
    } catch (err) {
      const message = extractErrorMessage(err, 'Không thể cập nhật tin tuyển dụng');
      set({ error: message, isLoading: false });
      return { success: false, message };
    }
  },

  deleteJob: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/jobs/${id}`);
      set((state) => ({
        myJobs: state.myJobs.filter((job) => job._id !== id),
        jobs: state.jobs.filter((job) => job._id !== id),
        isLoading: false,
      }));
      return { success: true };
    } catch (err) {
      const message = extractErrorMessage(err, 'Không thể xóa tin tuyển dụng');
      set({ error: message, isLoading: false });
      return { success: false, message };
    }
  },
}));

export default useJobStore;