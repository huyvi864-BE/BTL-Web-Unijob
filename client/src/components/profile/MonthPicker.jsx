import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const MIN_YEAR = 1900;
const MAX_YEAR = 2100;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const monthValue = (year, month) => `${year}-${String(month + 1).padStart(2, "0")}`;
const yearPage = (year) => MIN_YEAR + Math.floor((year - MIN_YEAR) / 12) * 12;
const navClass = "grid size-8 shrink-0 place-items-center rounded-lg text-[#607d8b] hover:bg-[#f1f5f8] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-25";

export default function MonthPicker({ id, name, label, value = "", onChange, onBlur, inputRef, disabled, "aria-invalid": invalid, "aria-describedby": describedBy }) {
  const popupId = useId();
  const [today] = useState(() => new Date());
  const selected = /^(19\d{2}|20\d{2}|2100)-(0[1-9]|1[0-2])$/.exec(value || "");
  const selectedYear = selected ? Number(selected[1]) : null;
  const selectedMonth = selected ? Number(selected[2]) - 1 : null;
  const [view, setView] = useState(null);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const pendingFocus = useRef(false);
  const expanded = Boolean(view && !disabled);

  function close(restoreFocus = false) {
    setView(null);
    onBlur?.();
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  function show() {
    if (disabled) return;
    if (expanded) { close(); return; }
    pendingFocus.current = true;
    setView({ year: selectedYear ?? clamp(today.getFullYear(), MIN_YEAR, MAX_YEAR), mode: "months", focus: selectedMonth ?? today.getMonth() });
  }

  function pick(month, year = view.year) {
    onChange(monthValue(year, month));
    close(true);
  }

  function move(direction) {
    setView((current) => {
      const year = clamp(current.year + direction * (current.mode === "years" ? 12 : 1), MIN_YEAR, MAX_YEAR);
      return { ...current, year, focus: current.mode === "years" ? year - yearPage(year) : current.focus };
    });
  }

  function gridKeyDown(event, index) {
    const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
    const months = view.mode === "months";
    let next = months ? view.year * 12 + index : yearPage(view.year) + index;
    if (event.key in offsets) next += offsets[event.key];
    else if (event.key === "PageUp" || event.key === "PageDown") next += (event.key === "PageUp" ? -12 : 12);
    else if (event.key === "Home") next = months ? view.year * 12 : yearPage(view.year);
    else if (event.key === "End") next = months ? view.year * 12 + 11 : yearPage(view.year) + 11;
    else return;
    event.preventDefault();
    pendingFocus.current = true;
    if (months) {
      next = clamp(next, MIN_YEAR * 12, MAX_YEAR * 12 + 11);
      setView({ ...view, year: Math.floor(next / 12), focus: next % 12 });
    } else {
      next = clamp(next, MIN_YEAR, MAX_YEAR);
      setView({ ...view, year: next, focus: next - yearPage(next) });
    }
  }

  useLayoutEffect(() => {
    if (!expanded) return;
    const position = () => {
      const panel = panelRef.current, trigger = triggerRef.current;
      if (!panel || !trigger) return;
      const box = trigger.getBoundingClientRect(), viewport = window.visualViewport;
      const width = viewport?.width ?? window.innerWidth, height = viewport?.height ?? window.innerHeight;
      const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
      panel.style.width = `${Math.min(276, width - 24)}px`;
      panel.style.maxHeight = `${height - 24}px`;
      panel.style.left = `${clamp(box.left, left + 12, left + width - panel.offsetWidth - 12)}px`;
      panel.style.top = `${box.bottom + 8 + panel.offsetHeight <= top + height - 12 ? box.bottom + 8 : Math.max(top + 12, box.top - panel.offsetHeight - 8)}px`;
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(panelRef.current);
    window.addEventListener("resize", position);
    document.addEventListener("scroll", position, true);
    window.visualViewport?.addEventListener("resize", position);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", position);
      document.removeEventListener("scroll", position, true);
      window.visualViewport?.removeEventListener("resize", position);
    };
  }, [expanded]);

  useLayoutEffect(() => {
    if (expanded && pendingFocus.current) {
      panelRef.current?.querySelector(`[data-cell="${view.focus}"]`)?.focus({ preventScroll: true });
      pendingFocus.current = false;
    }
  }, [expanded, view]);

  useEffect(() => {
    if (!expanded) return;
    function outside(event) {
      if (!rootRef.current?.contains(event.target)) { setView(null); onBlur?.(); }
    }
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [expanded, onBlur]);

  const months = view?.mode === "months";
  const page = view ? yearPage(view.year) : MIN_YEAR;
  return (
    <div ref={rootRef} className="uj-month-picker min-w-0 [color-scheme:light] [&_*]:transition-none! [&_*]:animate-none!" onBlurCapture={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (expanded && event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(true); }
    }}>
      <button ref={(node) => { triggerRef.current = node; inputRef?.(node); }} id={id} name={name} type="button" disabled={disabled} aria-label={label} aria-haspopup="dialog" aria-expanded={expanded} aria-controls={expanded ? popupId : undefined} aria-invalid={invalid} aria-describedby={[`${id}-value`, describedBy].filter(Boolean).join(" ")} onClick={show} onKeyDown={(event) => {
        if (!expanded && ["ArrowDown", "ArrowUp"].includes(event.key)) { event.preventDefault(); show(); }
      }} className="flex h-11 w-full min-w-0 items-center justify-between gap-3 rounded-[9px] border border-[#cbd2dc] bg-white px-[13px] text-left text-sm font-normal text-[#181818] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&[aria-invalid=true]]:border-[#cd7d8e]">
        <span id={`${id}-value`} className={`truncate ${selected ? "" : "text-[#686868]"}`}>{selected ? `Tháng ${selected[2]}, ${selected[1]}` : "Chọn tháng / năm"}</span>
        <CalendarDays size={17} className="shrink-0 text-[#607d8b]" aria-hidden="true" />
      </button>
      {expanded && <div ref={panelRef} id={popupId} role="dialog" aria-label={`${label} – chọn tháng và năm`} className="fixed z-[1000] w-[276px] overflow-y-auto rounded-2xl border border-[#dce5eb] bg-white p-3 text-[#345563] shadow-[0_8px_28px_#263b4a24]">
        <div className="mb-3 flex h-9 items-center justify-between gap-2">
          <button type="button" aria-label={months ? "Năm trước" : "12 năm trước"} disabled={months ? view.year <= MIN_YEAR : page <= MIN_YEAR} className={navClass} onClick={() => move(-1)}><ChevronLeft size={16} aria-hidden="true" /></button>
          <button type="button" className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium hover:bg-[#f1f5f8]" aria-label={months ? "Chọn năm" : "Quay lại chọn tháng"} onClick={() => {
            pendingFocus.current = true;
            setView({ ...view, mode: months ? "years" : "months", focus: months ? view.year - page : selectedMonth ?? today.getMonth() });
          }}>{months ? `Năm ${view.year}` : `${page} – ${Math.min(page + 11, MAX_YEAR)}`}<ChevronDown size={13} aria-hidden="true" /></button>
          <button type="button" aria-label={months ? "Năm sau" : "12 năm sau"} disabled={months ? view.year >= MAX_YEAR : page + 12 > MAX_YEAR} className={navClass} onClick={() => move(1)}><ChevronRight size={16} aria-hidden="true" /></button>
        </div>
        <div role="grid" aria-label={months ? `Chọn tháng năm ${view.year}` : "Chọn năm"} className="flex flex-col gap-1.5">
          {[0, 1, 2, 3].map((row) => <div key={row} role="row" className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((column) => {
              const index = row * 3 + column, year = page + index;
              const active = months ? selectedYear === view.year && selectedMonth === index : selectedYear === year;
              return <button key={index} data-cell={index} type="button" role="gridcell" aria-label={months ? `Tháng ${index + 1} năm ${view.year}` : `Năm ${year}`} aria-selected={active} disabled={!months && year > MAX_YEAR} tabIndex={view.focus === index ? 0 : -1} onKeyDown={(event) => gridKeyDown(event, index)} onFocus={() => {
                if (view.focus !== index) setView({ ...view, focus: index });
              }} onClick={() => {
                if (months) pick(index);
                else { pendingFocus.current = true; setView({ year, mode: "months", focus: selectedMonth ?? today.getMonth() }); }
              }} className={`h-10 rounded-xl text-[13px] font-normal focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8397a3] disabled:opacity-25 ${active ? "bg-[#101010] text-white" : "bg-white text-[#456573] hover:bg-[#f1f5f8]"}`}>{months ? `Tháng ${index + 1}` : year}</button>;
            })}
          </div>)}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#e8edf1] pt-2">
          <button type="button" className="rounded-lg px-2 py-1 text-xs text-[#607d8b] hover:bg-[#f1f5f8] disabled:opacity-35" disabled={!value} onClick={() => { onChange(""); close(true); }}>Xóa</button>
          <button type="button" className="rounded-lg px-2 py-1 text-xs text-[#345563] hover:bg-[#f1f5f8]" onClick={() => pick(today.getMonth(), clamp(today.getFullYear(), MIN_YEAR, MAX_YEAR))}>Tháng này</button>
        </div>
      </div>}
    </div>
  );
}
