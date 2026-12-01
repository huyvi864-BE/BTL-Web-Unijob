import { shell } from "./styles.js";

const currentYear = new Date().getFullYear();
const placeholder = "inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-inherit [font:inherit] cursor-default";

export default function Footer() {
  return (
    <footer className={shell.footer} aria-label="Chân trang UniJob">
      <span>© {currentYear} UniJob.</span>
      <nav aria-label="Thông tin UniJob" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <button type="button" disabled title="Điều khoản (chưa triển khai)" className={placeholder}>
          Điều khoản
        </button>
        <button type="button" disabled title="Quyền riêng tư (chưa triển khai)" className={placeholder}>
          Quyền riêng tư
        </button>
        <button type="button" disabled title="Lựa chọn quyền riêng tư (chưa triển khai)" className={placeholder}>
          Lựa chọn quyền riêng tư
        </button>
      </nav>
    </footer>
  );
}
