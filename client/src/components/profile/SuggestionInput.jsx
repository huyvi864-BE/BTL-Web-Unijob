import { useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { getProfileSuggestions } from "../../utils/profile.js";
import { ui } from "./styles.js";

export default function SuggestionInput({
  id,
  name,
  kind,
  value,
  onChange,
  onBlur,
  inputRef,
  disabled,
  placeholder,
  maxLength,
  error,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const inputElement = useRef(null);
  const listRef = useRef(null);
  const options = getProfileSuggestions(kind, value);
  const expanded = open && !disabled && options.length > 0;
  const hint =
    kind === "language" ? null : kind === "industry"
      ? "Chọn lĩnh vực gợi ý hoặc nhập lĩnh vực của bạn."
      : "Gõ địa điểm để xem gợi ý. Bạn vẫn có thể nhập đầy đủ số nhà, đường và khu vực.";
  const suggestionLabel =
    kind === "language" ? "Gợi ý ngôn ngữ" : kind === "industry" ? "Gợi ý lĩnh vực hoạt động" : "Gợi ý địa chỉ";

  function choose(option) {
    onChange(option.value);
    setOpen(false);
    setActiveIndex(0);
    inputElement.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!options.length) return;
      const next = !expanded
        ? event.key === "ArrowDown"
          ? 0
          : options.length - 1
        : (activeIndex +
            (event.key === "ArrowDown" ? 1 : -1) +
            options.length) %
          options.length;
      setOpen(true);
      setActiveIndex(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && expanded) {
      event.preventDefault();
      choose(options[activeIndex] || options[0]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={ui.suggestionPicker}>
      <div className={ui.suggestionInputWrap}>
        <input
          id={id}
          name={name}
          className={kind === "language" ? "h-11 [color-scheme:light]" : undefined}
          ref={(element) => {
            inputElement.current = element;
            inputRef(element);
          }}
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={expanded}
          aria-controls={expanded ? id + "-suggestions" : undefined}
          aria-activedescendant={
            expanded
              ? id + "-suggestion-" + Math.min(activeIndex, options.length - 1)
              : undefined
          }
          aria-invalid={Boolean(error)}
          aria-describedby={[hint ? id + "-hint" : "", error ? id + "-error" : ""].filter(Boolean).join(" ") || undefined}
          autoComplete="off"
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          value={value}
          onFocus={() => {
            setOpen(true);
            setActiveIndex(0);
          }}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onBlur={(event) => {
            onBlur();
            const next = event.relatedTarget;
            const dialog = event.currentTarget.closest("dialog");
            const buttonAction =
              next?.tagName === "BUTTON" &&
              (next.form === event.currentTarget.form ||
                (dialog && next.closest("dialog") === dialog));
            if (!rootRef.current?.contains(next) && !buttonAction) setOpen(false);
          }}
          onKeyDown={handleKeyDown}
        />
        {value ? (
          <button
            type="button"
            className={ui.suggestionClear}
            aria-label={
              kind === "language" ? "Xóa ngôn ngữ đang nhập" : kind === "industry"
                ? "Xóa lĩnh vực đang nhập"
                : "Xóa địa chỉ đang nhập"
            }
            disabled={disabled}
            onClick={() => {
              onChange("");
              inputElement.current?.focus();
              setOpen(true);
              setActiveIndex(0);
            }}
          >
            <X size={15} aria-hidden="true" />
          </button>
        ) : (
          <ChevronDown
            size={16}
            className={ui.suggestionChevron}
            aria-hidden="true"
          />
        )}
      </div>
      {expanded && (
        <ul
          ref={listRef}
          id={id + "-suggestions"}
          className={[ui.skillsSuggestions, ui.fieldSuggestions].join(" ")}
          role="listbox"
          aria-label={suggestionLabel}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={id + "-suggestion-" + index}
              role="option"
              aria-selected={activeIndex === index}
              tabIndex={-1}
              className={activeIndex === index ? ui.activeSkillOption : ""}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
            >
              <span>{option.label}</span>
              {activeIndex === index && <Check size={14} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
      {hint && <small id={id + "-hint"} className={ui.suggestionHint}>
        {open && value.trim() && !options.length
          ? "Chưa có gợi ý phù hợp. Bạn có thể lưu nội dung đã nhập."
          : hint}
      </small>}
      {error && (
        <small id={id + "-error"} className={ui.fieldError} role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
