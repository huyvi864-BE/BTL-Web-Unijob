import { useEffect, useRef, useState } from "react";
import { BookOpen, BriefcaseBusiness, Brush, Code2, Coffee, GraduationCap, Laptop, Megaphone, Pause, Play } from "lucide-react";
import { usePageVisible, useReducedMotion } from "./useMotion.js";

const topics = [
  {label:"Part-time",icon:BriefcaseBusiness,font:"font-extrabold tracking-[-.04em]"},
  {label:"THỰC TẬP",icon:GraduationCap,font:"text-[13px] font-semibold tracking-[.16em]"},
  {label:"Remote",icon:Laptop,font:"font-bold tracking-[-.02em]"},
  {label:"Công nghệ",icon:Code2,font:"font-bold italic tracking-[-.03em]"},
  {label:"Marketing",icon:Megaphone,font:"font-serif text-lg font-semibold"},
  {label:"Dịch vụ",icon:Coffee,font:"font-mono text-sm font-bold tracking-[.04em]"},
  {label:"Thiết kế",icon:Brush,font:"text-lg font-extrabold tracking-[-.05em]"},
  {label:"Giáo dục",icon:BookOpen,font:"font-serif text-lg italic"},
];

export default function Marquee() {
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisible();
  const [paused, setPaused] = useState(false);
  const track = useRef(null);
  const pauseMotion = useRef(false);
  const hover = useRef(false);

  useEffect(() => { pauseMotion.current = paused || !pageVisible; }, [paused, pageVisible]);

  useEffect(() => {
    const element = track.current;
    if (reducedMotion) {
      element.style.transform = "";
      return;
    }
    let x = 0, velocity = 26, last = 0, half = 0, frameId;
    const observer = new ResizeObserver(() => { half = element.firstElementChild.getBoundingClientRect().width; });
    observer.observe(element.firstElementChild);
    function frame(now) {
      const dt = last ? Math.min(.05, (now - last) / 1000) : 0;
      last = now;
      const target = pauseMotion.current || hover.current ? 0 : 26;
      velocity += (target - velocity) * Math.min(1, dt * 3.2);
      if (!target && velocity < .02) velocity = 0;
      x -= velocity * dt;
      if (half && x <= -half) x += half;
      element.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      frameId = requestAnimationFrame(frame);
    }
    frameId = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(frameId); observer.disconnect(); };
  }, [reducedMotion]);

  function list(duplicate) {
    return (
      <ul aria-label={duplicate ? undefined : "Các nhóm cơ hội trên UniJob"} aria-hidden={duplicate || undefined} className={reducedMotion ? "flex w-full flex-wrap items-center justify-center gap-x-7 gap-y-3" : "flex min-w-[1300px] items-center justify-around gap-[34px] px-[17px]"}>
        {topics.map(({label,icon:Icon,font}) => <li key={label} className={`flex h-[52px] shrink-0 items-center gap-[7px] whitespace-nowrap text-[#68776e] opacity-80 [transition:opacity_.35s_cubic-bezier(.2,.8,.2,1),color_.35s,transform_.45s_cubic-bezier(.34,1.45,.64,1)] group-hover/strip:opacity-35 hover:scale-[1.06] hover:text-[#173b26] hover:opacity-100! motion-reduce:transform-none motion-reduce:transition-none ${font}`}><Icon size={20} strokeWidth={1.7} aria-hidden="true" /><span className="leading-none">{label}</span></li>)}
      </ul>
    );
  }

  return (
    <section aria-label="Khám phá các nhóm việc làm" className="mx-auto max-w-[1240px] px-4 pb-1 pt-7 sm:px-8">
      <div className="mb-2 flex items-center justify-center gap-3 text-[10px] text-[#7a8974] sm:text-[11px]">
        <p className="font-medium tracking-[.03em]">Cơ hội cho mọi bước khởi đầu</p>
        {!reducedMotion && <button type="button" aria-label={paused ? "Tiếp tục dải chủ đề" : "Tạm dừng dải chủ đề"} onClick={() => setPaused((value) => !value)} className="grid size-7 place-items-center rounded-full text-[#58734a] hover:bg-[#eef3e8]">{paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}</button>}
      </div>
      <div className={reducedMotion ? "border-b border-[#e6ece3] pb-5" : "group/strip overflow-hidden border-b border-[#e6ece3] pb-5 [mask-image:linear-gradient(90deg,transparent,#000_22%,#000_78%,transparent)]"} onPointerEnter={(event) => { if (event.pointerType === "mouse") hover.current = true; }} onPointerLeave={() => { hover.current = false; }}>
        <div ref={track} className={reducedMotion ? "w-full" : "flex w-max will-change-transform"}>
          {list(false)}{!reducedMotion && list(true)}
        </div>
      </div>
    </section>
  );
}
