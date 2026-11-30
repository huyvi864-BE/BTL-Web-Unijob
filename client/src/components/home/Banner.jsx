import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePageVisible, useReducedMotion } from "./useMotion.js";
import studentBanner from "../../assets/home/student.webp";
import careerBanner from "../../assets/home/career.webp";

const slides = [
  {
    image: studentBanner,
    alt: "Sinh viên bên laptop thả máy bay giấy hướng tới những cơ hội mới",
    label: "Cơ hội đầu tiên",
    eyebrow: "Dành cho thế hệ sẵn sàng bước tới",
    title: "Cơ hội đầu tiên.",
    accent: "Bước tiến của bạn.",
    description: "Tìm việc làm part-time, thực tập và remote phù hợp với lịch học. Tích lũy kinh nghiệm hôm nay, mở lối cho ngày mai.",
  },
  {
    image: careerBanner,
    alt: "Nữ sinh viên chuẩn bị hồ sơ và từng bước khám phá hành trình nghề nghiệp",
    label: "Khám phá tiềm năng",
    eyebrow: "Mỗi trải nghiệm là một bước trưởng thành",
    title: "Khám phá tiềm năng.",
    accent: "Mở lối tương lai.",
    description: "Bắt đầu từ điều bạn yêu thích. Khám phá những cơ hội để học hỏi, thử sức và tìm ra hướng đi của riêng mình.",
  },
];

export default function Banner() {
  const [active, setActive] = useState(0);
  const [focusPaused, setFocusPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisible();
  const autoRotate = !focusPaused && !reducedMotion && pageVisible;

  useEffect(() => {
    if (!autoRotate) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slides.length), 4000);
    return () => window.clearTimeout(timer);
  }, [active, autoRotate]);

  function showSlide(index) {
    setActive((index + slides.length) % slides.length);
  }

  return (
    <section
      id="gioi-thieu"
      aria-label="Khởi đầu cùng UniJob"
      aria-roledescription="trình chiếu"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-4 pt-6 sm:px-8 sm:pt-10"
      onFocusCapture={() => setFocusPaused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          showSlide(active + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="overflow-hidden rounded-[24px] bg-[#f9f5f4] sm:rounded-[28px]">
        <p className="px-7 pt-7 text-[10px] font-medium tracking-[.12em] text-[#827561] sm:px-12 sm:pt-8 sm:text-[11px]">PART-TIME <span className="mx-1.5">/</span> THỰC TẬP <span className="mx-1.5">/</span> REMOTE</p>
        <div className="grid overflow-hidden">
          {slides.map((slide, index) => {
            const selected = active === index;
            return (
              <div
                key={slide.label}
                role="group"
                aria-roledescription="banner"
                aria-label={`${index + 1} trên ${slides.length}: ${slide.label}`}
                aria-hidden={!selected}
                inert={!selected}
                className={`col-start-1 row-start-1 grid items-center transition-opacity duration-1000 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none lg:min-h-[440px] lg:grid-cols-[1fr_1fr] ${selected ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <div className="px-7 pb-2 pt-7 sm:px-12 sm:pt-8 lg:py-8 lg:pr-0">
                  <p className="mb-6 text-[10px] font-semibold uppercase tracking-[.15em] text-[#7f705c] sm:text-[11px]">{slide.eyebrow}</p>
                  <p className="text-[36px] font-medium leading-[1.12] tracking-[-1.4px] text-[#163c2d] sm:text-[48px] sm:tracking-[-2px] lg:text-[49px] xl:text-[53px]">
                    {slide.title}<br /><span className="text-[#8a6627]">{slide.accent}</span>
                  </p>
                  <p className="mt-5 max-w-[430px] text-sm leading-7 text-[#667367]">{slide.description}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Link to="/#viec-lam" className="inline-flex min-h-12 items-center gap-6 rounded-full bg-[#173b26] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#275538]">Khám phá việc làm <ArrowUpRight size={18} aria-hidden="true" /></Link>
                    <Link to="/register" className="inline-flex items-center gap-2 border-b border-[#9da68c] pb-1 text-xs font-semibold text-[#476440] hover:text-[#108a00]">Tạo hồ sơ của bạn <ArrowRight size={15} aria-hidden="true" /></Link>
                  </div>
                </div>
                <div className="min-w-0 px-3 pb-2 sm:px-6 lg:pl-0 lg:pr-5">
                  <img src={slide.image} width={index === 0 ? 735 : 1536} height={index === 0 ? 490 : 1024} alt={slide.alt} fetchPriority={index === 0 ? "high" : "auto"} className="aspect-[3/2] w-full object-contain" />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center pb-4 pt-2 sm:pb-5">
          <div role="group" aria-label="Chọn banner" className="flex gap-1">
            {slides.map((slide, index) => <button key={slide.label} type="button" aria-label={`Xem banner ${index + 1}: ${slide.label}`} aria-current={active === index ? "true" : undefined} onClick={() => showSlide(index)} className="grid size-11 place-items-center rounded-full"><span aria-hidden="true" className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${active === index ? "w-5 bg-[#173b26]" : "w-1.5 bg-[#c8c6b9]"}`} /></button>)}
          </div>
          <p className="sr-only" aria-live={autoRotate ? "off" : "polite"} aria-atomic="true">Banner {active + 1} trên {slides.length}: {slides[active].label}</p>
        </div>
      </div>
    </section>
  );
}
