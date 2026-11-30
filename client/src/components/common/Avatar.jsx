import { useState } from "react";

export default function Avatar({ src, name }) {
  const [failedSource, setFailedSource] = useState(null);
  const words = (name || "U").trim().split(/\s+/).filter(Boolean);
  const initials = [words[0]?.[0], words.length > 1 ? words.at(-1)?.[0] : ""]
    .join("")
    .toUpperCase();
  return src && failedSource !== src ? (
    <img
      key={src}
      className={
        "av-image rounded-[inherit] block w-full h-full shrink-0 object-cover animate-[uj-avatar-appear_.42s_cubic-bezier(.34,1.45,.64,1)] motion-reduce:animate-none"
      }
      src={src}
      alt=""
      draggable={false}
      onError={() => setFailedSource(src)}
    />
  ) : (
    initials || "U"
  );
}
