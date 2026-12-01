import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "../../common/Logo.jsx";

const navigation = [
  { to: "/#viec-lam", label: "Tìm việc làm" },
  { to: "/#cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" },
  { to: "/register", label: "Dành cho nhà tuyển dụng" },
];

export default function GuestHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function onKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  return (
    <header aria-label="Điều hướng dành cho khách" className="sticky top-0 z-40 border-b border-[#e9eee8] bg-white/95 backdrop-blur-md" onKeyDown={onKeyDown}>
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-2 px-4 sm:h-20 sm:px-8 lg:gap-8">
        <Link to="/" aria-label="UniJob, trang chủ" onClick={closeMenu} className="flex shrink-0 items-center gap-2.5 text-[#17251e] no-underline">
          <Logo decorative className="h-7 [&_.brand-mark]:hidden sm:h-9 sm:[&_.brand-mark]:block" />
        </Link>
        <nav aria-label="Khám phá UniJob" className="hidden items-center gap-7 text-[13px] font-medium lg:flex">
          {navigation.map(({ to, label }) => (
            <Link key={to} to={to} className="py-2 text-[#35453c] transition-colors hover:text-black">{label}</Link>
          ))}
        </nav>
        <nav aria-label="Tài khoản khách" className="ml-auto flex items-center gap-1 text-xs font-semibold sm:gap-4 sm:text-[13px]">
          <Link to="/login" onClick={closeMenu} className="rounded-full px-1.5 py-2.5 hover:text-black sm:px-3">Đăng nhập</Link>
          <Link to="/register" onClick={closeMenu} className="inline-flex items-center gap-2 rounded-full bg-[#108a00] px-3 py-2.5 text-white transition-colors hover:text-black sm:px-5">
            Đăng ký <ArrowUpRight size={15} aria-hidden="true" className="hidden sm:block" />
          </Link>
        </nav>
        <button ref={menuButton} type="button" aria-label={menuOpen ? "Đóng menu khách" : "Mở menu khách"} aria-expanded={menuOpen} aria-controls="public-navigation" onClick={() => setMenuOpen((value) => !value)} className="-ml-1 grid size-9 shrink-0 place-items-center rounded-lg text-[#35453c] hover:bg-[#f0f5ef] lg:hidden">
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
      {menuOpen && (
        <nav id="public-navigation" aria-label="Khám phá UniJob trên điện thoại" className="absolute inset-x-0 top-full grid gap-1 border-b border-[#e0e8de] bg-white px-5 py-4 shadow-lg lg:hidden">
          {navigation.map(({ to, label }) => (
            <Link key={to} to={to} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-[#f0f5ef] hover:text-black">{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
