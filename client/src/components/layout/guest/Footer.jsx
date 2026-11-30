import { Link } from "react-router";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Logo from "../../common/Logo.jsx";
import { BsGithub, BsLinkedin, BsTwitterX, BsStackOverflow } from "react-icons/bs";

const currentYear = new Date().getFullYear();

const socialLinks = [
  { label: "GitHub", href: "https://github.com/", icon: BsGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: BsLinkedin },
  { label: "X", href: "https://x.com/", icon: BsTwitterX },
  { label: "Stack Overflow", href: "https://stackoverflow.com/", icon: BsStackOverflow },
];

const groups = [
  {
    title: "Dành cho sinh viên",
    links: [
      ["Khám phá việc làm", "/#viec-lam"],
      ["Tạo tài khoản sinh viên", "/register"],
      ["Hồ sơ của tôi", "/student/profile"],
      ["Việc làm đã ứng tuyển", "/student/applications"],
    ],
  },
  {
    title: "Dành cho doanh nghiệp",
    links: [
      ["Bắt đầu tuyển dụng", "/register"],
      ["Quản lý tin tuyển dụng", "/employer/jobs"],
      ["Hồ sơ doanh nghiệp", "/employer/profile"],
      ["Đăng nhập", "/login"],
    ],
  },
  {
    title: "Khám phá UniJob",
    links: [
      ["Về UniJob", "/#gioi-thieu"],
      ["Câu hỏi thường gặp", "/#cau-hoi-thuong-gap"],
      ["Tìm cơ hội đầu tiên", "/#viec-lam"],
      ["Tham gia UniJob", "/register"],
    ],
  },
];

export default function GuestFooter() {
  return (
    <footer aria-label="Chân trang dành cho khách" className="border-t border-[#e2e9e0] bg-white">
      <div className="mx-auto max-w-[1240px] px-5 pb-7 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:gap-12 lg:pb-20">
          <div>
            <Link to="/" className="inline-flex" aria-label="UniJob, trang chủ"><Logo decorative className="h-10" /></Link>
            <p className="mt-4 max-w-[220px] text-sm leading-7 text-[#68776e]">Từ giảng đường đến công việc đầu tiên. Cùng bạn bắt đầu một hành trình mới.</p>
            <Link to="/register" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#108a00] transition-colors hover:text-black hover:underline">Bắt đầu cùng UniJob <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={`${title}, chân trang`}>
              <h2 className="mb-5 text-xs font-semibold uppercase tracking-[.09em] text-[#354b3c]">{title}</h2>
              <ul className="space-y-3.5">
                {links.map(([label, to]) => (
                  <li key={label}><Link to={to} className="text-[13px] leading-6 text-[#68776e] transition-colors hover:text-black hover:underline">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#e2e9e0] pt-6 text-xs text-[#738177]">
          <p>© {currentYear} UniJob. Khởi đầu sự nghiệp của bạn.</p>
          <nav aria-label="Mạng xã hội" className="flex items-center gap-1 sm:ml-auto">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="group grid size-10 place-items-center rounded-full transition-colors hover:bg-[#f3f4f6]">
                <Icon size={20} aria-hidden="true" focusable="false" className="size-5 text-black opacity-60 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
              </a>
            ))}
          </nav>
          <Link to="/#gioi-thieu" aria-label="Về đầu trang" className="grid size-9 place-items-center rounded-full border border-[#dce5d9] text-[#354b3c] hover:bg-[#f0f5ef] hover:text-black"><ArrowUp size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
