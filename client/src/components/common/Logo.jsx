const assetBase = import.meta.env.BASE_URL;

export default function Logo({ markOnly = false, showMark = true, decorative = false, className = "h-9" }) {
  return (
    <span
      data-brand="unijob"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "UniJob"}
      aria-hidden={decorative || undefined}
      className={`inline-flex shrink-0 items-center gap-2 align-middle ${className}`}
    >
      {showMark && <img src={`${assetBase}favicon.svg`} width="56" height="56" alt="" draggable={false} className="brand-mark h-full w-auto shrink-0" />}
      {!markOnly && <img src={`${assetBase}brand/wordmark.svg`} width="3298" height="1107" alt="" draggable={false} className="brand-wordmark h-[78%] w-auto shrink-0" />}
    </span>
  );
}
