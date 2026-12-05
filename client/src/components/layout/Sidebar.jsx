import { useEffect, useRef } from "react";
import { Link, NavLink, matchPath, useLocation, useNavigate } from "react-router";
import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  CircleHelp,
  FileText,
  LogOut,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import { useAuth } from "../../context/useAuth.js";
import AccountMenu from "./AccountMenu.jsx";
import { shell } from "./styles.js";
import Logo from "../common/Logo.jsx";

export default function Sidebar({
  expanded,
  mobileOpen,
  onExpandedChange,
  onCloseMobile,
}) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const reviewingApplicants = [
    "/employer/applicants",
    "/employer/applicants/:jobId",
    "/employer/jobs/:jobId/applicants",
  ].some((path) =>
    matchPath({ path, end: true }, pathname),
  );
  const navigate = useNavigate();
  const helpRef = useRef(null);
  const expandButtonRef = useRef(null);
  const collapseButtonRef = useRef(null);
  const focusToggle = useRef(false);
  const showLabels = expanded || mobileOpen;
  const student = user?.role === "student";
  const employer = user?.role === "employer";
  const items = [{ to: "/", label: "Tìm việc làm", icon: Search }];

  if (student || employer) {
    items.push(
      {
        to: student ? "/student/profile" : "/employer/profile",
        label: student ? "Hồ sơ của tôi" : "Doanh nghiệp",
        icon: student ? UserRound : Building2,
      },
      {
        to: student ? "/student/applications" : "/employer/jobs",
        label: student ? "Việc làm đã ứng tuyển" : "Tin tuyển dụng",
        icon: student ? FileText : BriefcaseBusiness,
      },
    );
    if (employer) items.push(
      {
        to: reviewingApplicants ? pathname : "/employer/applicants",
        label: "Duyệt ứng viên",
        icon: UsersRound,
      },
    );
    items.push(
      { label: "Thông báo", icon: Bell, sectionStart: true },
      { label: "Tin nhắn", icon: MessageSquare },
      {
        label: student ? "Việc làm đã lưu" : "Ứng viên đã lưu",
        icon: Bookmark,
      },
    );
  }

  function signOut() {
    logout();
    onCloseMobile();
    navigate("/login", { replace: true });
  }

  function showHelp() {
    if (!helpRef.current) return;
    helpRef.current.open = true;
    helpRef.current.querySelector("summary")?.focus({ preventScroll: true });
  }

  function toggleSidebar(nextExpanded) {
    focusToggle.current = true;
    onExpandedChange(nextExpanded);
  }

  useEffect(() => {
    if (!focusToggle.current) return;
    focusToggle.current = false;
    (expanded ? collapseButtonRef : expandButtonRef).current?.focus({
      preventScroll: true,
    });
  }, [expanded]);

  return (
    <aside
      id="app-navigation"
      className={shell.rail}
      aria-label="Điều hướng UniJob"
      onKeyDown={(event) => {
        if (event.key === "Escape") onCloseMobile();
      }}
    >
      <div className={shell.brandRow}>
        <div className={shell.brandClip}>
          <div className={shell.brand}>
            <Link
              to="/"
              className={shell.brandHome}
              title="UniJob, trang chủ"
              aria-label="UniJob, trang chủ"
              aria-hidden={!showLabels}
              tabIndex={showLabels ? 0 : -1}
              onClick={onCloseMobile}
            >
              <span className={shell.brandMark} aria-hidden="true"><Logo markOnly decorative className="h-9" /></span>
              <span className={shell.brandWord} aria-hidden="true"><Logo decorative className="h-8" /></span>
            </Link>
            <button
              ref={collapseButtonRef}
              type="button"
              className={shell.collapseButton}
              title="Thu gọn thanh điều hướng"
              aria-label="Thu gọn thanh điều hướng"
              aria-expanded={expanded}
              aria-hidden={!expanded}
              tabIndex={expanded ? 0 : -1}
              aria-controls="app-navigation"
              onClick={() => toggleSidebar(false)}
            >
              <PanelLeftClose size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <button
          ref={expandButtonRef}
          type="button"
          className={shell.expandButton}
          title="Mở rộng thanh điều hướng"
          aria-label="Mở rộng thanh điều hướng"
          aria-expanded={expanded}
          aria-hidden={showLabels}
          tabIndex={showLabels ? -1 : 0}
          aria-controls="app-navigation"
          onClick={() => toggleSidebar(true)}
        >
          <span>
            <PanelLeftOpen size={21} aria-hidden="true" />
          </span>
        </button>
        <button
          type="button"
          className={shell.mobileClose}
          aria-label="Đóng menu"
          onClick={onCloseMobile}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      {user && (
        <AccountMenu
          user={user}
          expanded={showLabels}
          onNavigate={onCloseMobile}
          onHelp={showHelp}
          onLogout={signOut}
        />
      )}
      <nav className={shell.nav} aria-label="Các chức năng">
        {items.map(({ to, label, icon: Icon, sectionStart }) =>
          to ? (
            <NavLink
              key={label}
              end={
                to === "/" || to.endsWith("/profile") || to === "/employer/jobs"
              }
              to={to}
              title={label}
              aria-label={label}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                [
                  shell.navItem,
                  isActive
                  || (to === "/" && pathname.startsWith("/jobs/"))
                    ? shell.active
                    : "",
                ].join(" ")
              }
            >
              <span className={shell.iconSlot}>
                <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
              </span>
              <span
                className={[shell.navLabel, shell.railText].join(" ")}
                aria-hidden={!showLabels}
              >
                {label}
              </span>
            </NavLink>
          ) : (
            <button
              key={label}
              type="button"
              className={[
                shell.navItem,
                sectionStart ? shell.secondaryStart : "",
              ].join(" ")}
              disabled
              title={label}
              aria-label={label}
            >
              <span className={shell.iconSlot}>
                <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
              </span>
              <span
                className={[shell.navLabel, shell.railText].join(" ")}
                aria-hidden={!showLabels}
              >
                {label}
              </span>
            </button>
          ),
        )}
      </nav>
      <div className={shell.railBottom}>
        <details ref={helpRef} className={shell.help}>
          <summary title="Trợ giúp" aria-label="Trợ giúp">
            <span className={shell.iconSlot}>
              <CircleHelp size={21} strokeWidth={1.65} aria-hidden="true" />
            </span>
            <span
              className={[shell.navLabel, shell.railText].join(" ")}
              aria-hidden={!showLabels}
            >
              Trợ giúp
            </span>
          </summary>
          <div className={shell.helpContent}>
            <strong>Sử dụng UniJob</strong>
            <p>
              Dùng menu để tìm việc làm, cập nhật hồ sơ và theo dõi đơn ứng
              tuyển hoặc tin tuyển dụng theo tài khoản của bạn.
            </p>
          </div>
        </details>
        {user && (
          <button
            type="button"
            className={shell.navItem}
            onClick={signOut}
            title="Đăng xuất"
            aria-label="Đăng xuất"
          >
            <span className={shell.iconSlot}>
              <LogOut size={18} strokeWidth={1.65} aria-hidden="true" />
            </span>
            <span
              className={[shell.navLabel, shell.railText].join(" ")}
              aria-hidden={!showLabels}
            >
              Đăng xuất
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
