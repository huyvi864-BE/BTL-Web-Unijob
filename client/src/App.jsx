import { Route, Routes } from "react-router";

import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import AppLayout, { SiteLayout } from "./components/layout/AppLayout.jsx";
import ApplicantsLayout from "./components/layout/ApplicantsLayout.jsx";
import HomePage from "./pages/home/HomePage.jsx";

import LoginPage from "./pages/auth/LoginPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import ProfilePage from "./pages/profile/ProfilePage.jsx";
import JobDetailPage from "./pages/jobs/JobDetailPage.jsx";
import EmployerJobDashboard from "./pages/jobs/EmployerJobDashboard.jsx";
import StudentApplicationsPage from "./pages/applications/StudentApplicationsPage.jsx";
import ApplicantReviewPage from "./pages/applications/ApplicantReviewPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="*" element={<p className="mx-auto max-w-5xl px-5 py-16">Không tìm thấy trang.</p>} />
      </Route>

      <Route element={<AppLayout />}>
        <Route element={<ProtectedRoute role="student" />}>
          <Route path="/student/profile" element={<ProfilePage role="student" />} />

          <Route
            path="/student/applications"
            element={<StudentApplicationsPage />}
          />
        </Route>

        <Route element={<ProtectedRoute role="employer" />}>
          <Route path="/employer/profile" element={<ProfilePage role="employer" />} />

          <Route path="/employer/jobs" element={<EmployerJobDashboard />} />

          <Route path="/employer/applicants" element={<ApplicantsLayout />}>
            <Route path=":jobId" element={<ApplicantReviewPage />} />
          </Route>

          <Route
            path="/employer/jobs/:jobId/applicants"
            element={<ApplicantReviewPage />}
          />
        </Route>

      </Route>
    </Routes>
  );
}
