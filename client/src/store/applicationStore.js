import { create } from 'zustand';
import api from '../api/axiosClient.js';

const messageFrom = (error, fallback) => error.response?.data?.error?.message || fallback;

const useApplicationStore = create((set) => ({
  applications: [], applicants: [], isLoading: false, error: null,
  fetchMyApplications: async () => {
    set({ applications: [], isLoading: true, error: null });
    try {
      const response = await api.get('/applications/me');
      set({ applications: response.data.data || [], isLoading: false });
    } catch (error) {
      set({
        applications: [],
        error: messageFrom(error, 'Không thể tải danh sách đơn ứng tuyển.'),
        isLoading: false,
      });
    }
  },
  withdrawApplication: async (id) => {
    try { await api.delete(`/applications/${id}`); set((state) => ({ applications: state.applications.filter((application) => application._id !== id) })); return { success: true }; }
    catch (error) { return { success: false, message: messageFrom(error, 'Không thể rút đơn ứng tuyển.') }; }
  },
  fetchApplicants: async (jobId) => {
    set({ isLoading: true, error: null, applicants: [] });
    try { const response = await api.get(`/jobs/${jobId}/applications`); set({ applicants: response.data.data, isLoading: false }); return response.data.data; }
    catch (error) { const message = messageFrom(error, 'Không thể tải danh sách ứng viên.'); set({ error: message, isLoading: false }); return []; }
  },
  updateApplicationStatus: async (id, status) => {
    try { const response = await api.patch(`/applications/${id}/status`, { status }); const updated = response.data.data; set((state) => ({ applicants: state.applicants.map((application) => application._id === id ? { ...application, ...updated } : application) })); return { success: true }; }
    catch (error) { return { success: false, message: messageFrom(error, 'Không thể cập nhật trạng thái.') }; }
  },
}));
export default useApplicationStore;
