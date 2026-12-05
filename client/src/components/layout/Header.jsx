import { Link, matchPath, useLocation } from "react-router";
import { Menu } from "lucide-react";
import { useAuth } from "../../context/useAuth.js";
import Breadcrumb from "./Breadcrumb.jsx";
import { shell } from "./styles.js";

const home = { to: "/", label: "Tìm việc làm" };
const pages = [
  { path: "/jobs/:id", items: [home, { label: "Chi tiết việc làm" }] },
  { path: "/student/profile", items: [home, { label: "Hồ sơ sinh viên" }] },
  { path: "/student/applications", items: [home, { label: "Việc làm đã ứng tuyển" }] },
  { path: "/employer/profile", items: [home, { label: "Hồ sơ doanh nghiệp" }] },
  { path: "/employer/applicants", items: [home, { label: "Duyệt ứng viên" }] },
  { path: "/employer/applicants/:jobId", items: [home, { label: "Duyệt ứng viên" }] },
  {
    path: "/employer/jobs",
    items: [home, { label: "Quản lý tin tuyển dụng" }],
  },
  {
    path: "/employer/jobs/:jobId/applicants",
    items: [
      home,
      { to: "/employer/jobs", label: "Quản lý tin tuyển dụng" },
      { label: "Duyệt ứng viên" },
    ],
  },
];

export default function Header({ mobileOpen, onOpenNavigation }) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const items =
    pathname === "/"
      ? [{ label: "Tìm việc làm" }]
      : pages.find((page) =>
          matchPath({ path: page.path, end: true }, pathname),
        )?.items || [home, { label: "Không tìm thấy trang" }];

  return (
    <header className={shell.pageNavigation} aria-label="Điều hướng trang">
      <button
        type="button"
        className={shell.mobileMenu}
        aria-label="Mở menu"
        aria-expanded={mobileOpen}
        aria-controls="app-navigation"
        onClick={onOpenNavigation}
      >
        <Menu size={22} aria-hidden="true" />
      </button>
      <Breadcrumb items={items} />
      {!user && (
        <nav
          aria-label="Tài khoản"
          className="ml-auto flex shrink-0 items-center gap-2 text-xs sm:gap-3 sm:text-sm"
        >
          <Link
            to="/login"
            className="rounded-full px-3 py-2 font-medium text-[#108a00] hover:bg-green-50"
          >
            Đăng nhập
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-[#108a00] px-3 py-2 font-semibold text-white hover:bg-[#087300] sm:px-4"
          >
            Đăng ký
          </Link>
        </nav>
      )}
    </header>
  );
}
