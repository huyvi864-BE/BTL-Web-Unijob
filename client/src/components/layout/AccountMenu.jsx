import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import {
  BriefcaseBusiness,
  Camera,
  ChevronDown,
  CircleHelp,
  FileText,
  LogOut,
  Settings,
  Settings2,
  UserRound,
} from "lucide-react";
import { account as accountClasses } from "./styles.js";
import Avatar from "../common/Avatar.jsx";

export default function AccountMenu({
  user,
  expanded,
  onNavigate,
  onHelp,
  onLogout,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const focusOnOpen = useRef(null);
  const menuId = useId();
  const student = user.role === "student";
  const profilePath = student ? "/student/profile" : "/employer/profile";
  const roleLabel = student ? "Tài khoản sinh viên" : "Nhà tuyển dụng";

  function close(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    if (focusOnOpen.current !== null) {
      const items = menuRef.current?.querySelectorAll('[role="menuitem"]');
      items?.[
        focusOnOpen.current < 0 ? items.length - 1 : focusOnOpen.current
      ]?.focus({ preventScroll: true });
      focusOnOpen.current = null;
    }
    function outside(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  function triggerKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const target = event.key === "ArrowDown" ? 0 : -1;
      if (open) {
        const items = menuRef.current?.querySelectorAll('[role="menuitem"]');
        items?.[target < 0 ? items.length - 1 : target]?.focus({
          preventScroll: true,
        });
      } else {
        focusOnOpen.current = target;
        setOpen(true);
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }
  }

  function menuKeyDown(event) {
    const items = [...menuRef.current.querySelectorAll('[role="menuitem"]')];
    const index = items.indexOf(document.activeElement);
    let next;
    if (event.key === "ArrowDown") next = (index + 1) % items.length;
    else if (event.key === "ArrowUp")
      next = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") close(true);
    if (next !== undefined) {
      event.preventDefault();
      items[next].focus({ preventScroll: true });
    }
  }

  function navigate() {
    close(true);
    onNavigate();
  }

  return (
    <div
      ref={rootRef}
      className={[
        accountClasses.root,
        expanded ? accountClasses.expanded : "",
        open ? accountClasses.open : "",
      ].join(" ")}
    >
      <button
        ref={triggerRef}
        type="button"
        className={accountClasses.trigger}
        aria-label={"Menu tài khoản của " + user.name}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        title="Menu tài khoản"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={triggerKeyDown}
      >
        <span className={accountClasses.triggerInner}>
          <span className={accountClasses.avatarSlot} aria-hidden="true">
            <span className={accountClasses.avatar}>
              <Avatar src={user.avatarUrl} name={user.name} />
            </span>
          </span>
          <span className={accountClasses.triggerCopy} aria-hidden={!expanded}>
            <strong>{user.name}</strong>
            <span>{roleLabel}</span>
          </span>
          <ChevronDown
            className={accountClasses.chevron}
            size={16}
            aria-hidden="true"
          />
        </span>
      </button>
      <div
        ref={menuRef}
        id={menuId}
        className={accountClasses.menu}
        role="menu"
        aria-label="Menu tài khoản"
        aria-hidden={!open}
        inert={!open}
        onKeyDown={menuKeyDown}
      >
        <div className={accountClasses.menuIdentity} style={{ "--item": 0 }}>
          <span className={accountClasses.avatar} aria-hidden="true">
            <Avatar src={user.avatarUrl} name={user.name} />
          </span>
          <div>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
        </div>
        <div className={accountClasses.role} style={{ "--item": 1 }}>
          <span>{student ? "Sinh viên" : "Nhà tuyển dụng"}</span>
          <small>Tài khoản UniJob</small>
        </div>
        <div
          className={accountClasses.separator}
          role="separator"
          style={{ "--item": 2 }}
        />
        <Link
          role="menuitem"
          tabIndex={-1}
          className={accountClasses.item}
          style={{ "--item": 3 }}
          to={profilePath}
          onClick={navigate}
        >
          <UserRound size={18} aria-hidden="true" />
          <span>{student ? "Hồ sơ của tôi" : "Hồ sơ doanh nghiệp"}</span>
        </Link>
        <Link
          role="menuitem"
          tabIndex={-1}
          className={accountClasses.item}
          style={{ "--item": 4 }}
          to={profilePath}
          state={{ profileAction: "edit-avatar" }}
          onClick={navigate}
        >
          <Camera size={18} aria-hidden="true" />
          <span>Đổi ảnh đại diện</span>
        </Link>
        <Link
          role="menuitem"
          tabIndex={-1}
          className={accountClasses.item}
          style={{ "--item": 5 }}
          to={profilePath}
          state={{ profileAction: "edit-contact" }}
          onClick={navigate}
        >
          <Settings2 size={18} aria-hidden="true" />
          <span>Thông tin tài khoản</span>
        </Link>
        <Link
          role="menuitem"
          tabIndex={-1}
          className={accountClasses.item}
          style={{ "--item": 6 }}
          to={student ? "/student/applications" : "/employer/jobs"}
          onClick={navigate}
        >
          {student ? (
            <FileText size={18} aria-hidden="true" />
          ) : (
            <BriefcaseBusiness size={18} aria-hidden="true" />
          )}
          <span>
            {student ? "Việc làm đã ứng tuyển" : "Quản lý tin tuyển dụng"}
          </span>
        </Link>
        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          aria-disabled="true"
          title="Cài đặt (chưa triển khai)"
          className={[accountClasses.item, "opacity-60 [cursor:default]"].join(" ")}
          style={{ "--item": 7 }}
        >
          <Settings size={18} aria-hidden="true" />
          <span>Cài đặt</span>
        </button>
        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          className={accountClasses.item}
          style={{ "--item": 8 }}
          onClick={() => {
            close();
            onHelp();
          }}
        >
          <CircleHelp size={18} aria-hidden="true" />
          <span>Trợ giúp sử dụng</span>
        </button>
        <div
          className={accountClasses.separator}
          role="separator"
          style={{ "--item": 9 }}
        />
        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          className={[accountClasses.item, accountClasses.signOut].join(" ")}
          style={{ "--item": 10 }}
          onClick={() => {
            close();
            onLogout();
          }}
        >
          <LogOut size={18} aria-hidden="true" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}
