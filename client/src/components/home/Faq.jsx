import { useId, useRef, useState } from "react";
import { Link } from "react-router";

const questions = [
  {question:"UniJob có những loại công việc nào?",answer:"UniJob giúp bạn tìm việc làm bán thời gian, thực tập và remote. Bạn có thể lọc theo ngành nghề, hình thức làm việc và địa điểm để chọn cơ hội phù hợp với lịch học và định hướng của mình."},
  {question:"Tôi có cần đăng nhập để tìm việc không?",answer:"Bạn có thể tìm kiếm, lọc và xem chi tiết việc làm khi chưa đăng nhập. Hãy tạo tài khoản sinh viên khi muốn xây dựng hồ sơ cá nhân và sử dụng khu vực dành riêng cho mình."},
  {question:"Tôi nên bổ sung gì vào hồ sơ sinh viên?",answer:"Hãy bắt đầu với trường học, ngành học, năm tốt nghiệp dự kiến và các kỹ năng của bạn. Bạn cũng có thể thêm phần giới thiệu, ảnh đại diện và đường dẫn portfolio hoặc dự án để nhà tuyển dụng hiểu rõ hơn về bạn."},
  {question:"Nhà tuyển dụng bắt đầu sử dụng UniJob thế nào?",answer:"Khi đăng ký, chọn vai trò nhà tuyển dụng rồi hoàn thiện tên, lĩnh vực hoạt động và thông tin liên hệ của doanh nghiệp. Sau khi đăng nhập, bạn sẽ có khu vực hồ sơ doanh nghiệp và quản lý tin tuyển dụng riêng."},
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  const id = useId();
  const buttons = useRef([]);

  function navigateQuestion(event, index) {
    const count = questions.length;
    const target = event.key === "ArrowDown" ? index + 1 : event.key === "ArrowUp" ? index - 1 : event.key === "Home" ? 0 : event.key === "End" ? count - 1 : null;
    if (target === null) return;
    event.preventDefault();
    buttons.current[(target + count) % count]?.focus();
  }

  return (
    <section id="cau-hoi-thuong-gap" aria-labelledby={`${id}-title`} className="mx-auto max-w-[1240px] scroll-mt-24 px-4 pb-14 pt-5 sm:px-8 sm:pb-20 sm:pt-8">
      <div className="grid gap-9 rounded-[24px] bg-[#f2f3f4] px-7 py-10 sm:px-12 sm:py-12 lg:grid-cols-[.8fr_1.5fr] lg:gap-16">
        <div>
          <p className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[.18em] text-[#6b7280]"><span aria-hidden="true" className="h-px w-9 bg-[#c5c9cf]" />Câu hỏi thường gặp</p>
          <h2 id={`${id}-title`} className="font-serif text-[48px] leading-[.99] tracking-[-1.5px] text-[#1f2937] sm:text-[62px] lg:text-[70px]">Bạn hỏi.<br /><span className="text-[#6b7280]">UniJob<br />trả lời.</span></h2>
          <p className="mt-6 max-w-[270px] text-[13px] leading-7 text-[#6b7280]">Một vài điều hữu ích trước khi bạn bắt đầu hành trình tìm việc cùng UniJob.</p>
          <Link to="/#viec-lam" className="mt-5 inline-block text-xs font-semibold text-[#4b5563] underline decoration-[#9ca3af] underline-offset-4 hover:text-[#111827] hover:decoration-[#111827]">Khám phá cơ hội dành cho bạn</Link>
        </div>
        <ul className="min-w-0 border-t border-[#d8dce1]">
          {questions.map(({question,answer},index) => {
            const expanded = open === index;
            const questionId = `${id}-question-${index}`;
            const answerId = `${id}-answer-${index}`;
            return (
              <li key={question} className="border-b border-[#d8dce1]">
                <h3>
                  <button ref={(element) => { buttons.current[index] = element; }} type="button" id={questionId} aria-expanded={expanded} aria-controls={answerId} onClick={() => setOpen((current) => current === index ? null : index)} onKeyDown={(event) => navigateQuestion(event,index)} className={`flex min-h-[74px] w-full items-center gap-4 rounded-lg py-5 text-left text-[14px] font-medium leading-6 transition-colors duration-200 hover:text-[#111827] focus-visible:outline-offset-[-2px] sm:text-[15px] ${expanded ? "text-[#374151]" : "text-[#4b5563]"}`}>
                    <span className="flex-1">{question}</span>
                    <span aria-hidden="true" className={`relative size-[26px] shrink-0 rounded-full transition-[background-color,transform] duration-500 ease-[cubic-bezier(.34,1.45,.64,1)] motion-reduce:transition-none ${expanded ? "bg-[#374151]" : "bg-[#e5e7eb]"}`}>
                      <span className={`absolute left-1/2 top-1/2 h-[1.75px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${expanded ? "bg-[#f9fafb]" : "bg-[#374151]"}`} />
                      <span className={`absolute left-1/2 top-1/2 h-[1.75px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[transform,background-color] duration-[550ms] ease-[cubic-bezier(.3,1.6,.5,1)] motion-reduce:transition-none ${expanded ? "rotate-180 bg-[#f9fafb]" : "rotate-90 bg-[#374151]"}`} />
                    </span>
                  </button>
                </h3>
                <div id={answerId} role="region" aria-labelledby={questionId} aria-hidden={!expanded} inert={!expanded} className={`grid transition-[grid-template-rows] duration-[450ms] ease-[cubic-bezier(.25,1,.35,1)] motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0 overflow-hidden"><p className={`pb-6 pr-10 text-[13px] leading-7 text-[#6b7280] motion-reduce:transform-none motion-reduce:transition-none ${expanded ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-500 delay-100 ease-[cubic-bezier(.3,1.4,.5,1)]" : "-translate-y-1.5 opacity-0 transition-[opacity,transform] duration-200"}`}>{answer}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
