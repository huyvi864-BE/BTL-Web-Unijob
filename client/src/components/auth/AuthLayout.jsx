import { ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router";
import { auth as layoutClasses } from "./styles.js";
import Logo from "../common/Logo.jsx";

export default function AuthLayout({
  children,
  visual,
  showVisualOnMobile = false,
  variant = "login",
}) {
  return (
    <div className={layoutClasses.page}>
      <header className={layoutClasses.header}>
        <Link
          to="/"
          className={layoutClasses.brand}
          aria-label="UniJob, trang chủ"
        >
          <Logo decorative showMark={false} className="h-7 sm:h-10" />
        </Link>
        <span className={layoutClasses.tagline}>Cơ hội mới. Khởi đầu mới.</span>
        <Link to="/" className={layoutClasses.backLink}>
          <ArrowLeft size={17} aria-hidden="true" /> Tìm việc làm
        </Link>
      </header>

      <main className={layoutClasses.surface}>
        <div
          className={`${layoutClasses.columns} ${variant === "register" ? layoutClasses.registerColumns : ""}`}
        >
          <section className={layoutClasses.formSide}>{children}</section>
          <aside
            className={`${layoutClasses.visualSide} ${showVisualOnMobile ? layoutClasses.showOnMobile : ""}`}
          >
            {visual}
          </aside>
        </div>
      </main>

      <footer className={layoutClasses.footer}>
        <span>
          <Check size={15} aria-hidden="true" /> Dành cho sinh viên
        </span>
        <span className={layoutClasses.footerDot} aria-hidden="true" />
        <span>
          <Check size={15} aria-hidden="true" /> Kết nối doanh nghiệp
        </span>
      </footer>
    </div>
  );
}
