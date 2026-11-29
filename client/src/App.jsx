import { Route, Routes } from "react-router";

import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import AppLayout from "./components/layout/AppLayout.jsx";

import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import StudentProfile from "./pages/profile/StudentProfile.jsx";
import CompanyProfile from "./pages/profile/CompanyProfile.jsx";
import JobListPage from "./pages/jobs/JobListPage.jsx";
import JobDetailPage from "./pages/jobs/JobDetailPage.jsx";
import EmployerJobDashboard from "./pages/jobs/EmployerJobDashboard.jsx";
import StudentApplicationsPage from "./pages/applications/StudentApplicationsPage.jsx";
import ApplicantReviewPage from "./pages/applications/ApplicantReviewPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<AppLayout />}>
        <Route path="/" element={<JobListPage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route element={<ProtectedRoute role="student" />}>
          <Route path="/student/profile" element={<StudentProfile />} />

          <Route
            path="/student/applications"
            element={<StudentApplicationsPage />}
          />
        </Route>

        <Route element={<ProtectedRoute role="employer" />}>
          <Route path="/employer/profile" element={<CompanyProfile />} />

          <Route path="/employer/jobs" element={<EmployerJobDashboard />} />

          <Route
            path="/employer/jobs/:jobId/applicants"
            element={<ApplicantReviewPage />}
          />
        </Route>

        <Route path="*" element={<p>Không tìm thấy trang.</p>} />
      </Route>
    </Routes>
  );
}
