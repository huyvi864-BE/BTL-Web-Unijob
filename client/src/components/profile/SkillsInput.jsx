import { useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { appendSkills, getSkillSuggestions } from "../../utils/profile.js";
import { MAX_SKILLS } from "../../constants/profile.js";
import { ui } from "./ui.js";

export default function SkillsInput({
  id,
  name,
  value,
  onChange,
  onBlur,
  inputRef,
  disabled,
  query,
  onQueryChange,
  error,
  onError,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const suggested = getSkillSuggestions(query, value);
  const trimmedQuery = query.trim();
  const exactMatch = suggested.some(
    (skill) => skill.toLowerCase() === trimmedQuery.toLowerCase(),
  );
  const alreadySelected = value.some(
    (skill) => skill.toLowerCase() === trimmedQuery.toLowerCase(),
  );
  const options = [...suggested.map((skill) => ({ skill, custom: false }))];
  if (trimmedQuery && !exactMatch && !alreadySelected)
    options.push({ skill: trimmedQuery, custom: true });
  const expanded = open && !disabled && options.length > 0;
  const activeOption =
    expanded && activeIndex < options.length
      ? id + "-option-" + activeIndex
      : undefined;

  function add(skill) {
    const result = appendSkills(value, skill);
    if (result.error) {
      onError(result.error);
      return;
    }
    onChange(result.skills);
    onQueryChange("");
    onError("");
    setOpen(false);
    setActiveIndex(0);
    searchRef.current?.focus();
  }

  function remove(index) {
    onChange(value.filter((_, position) => position !== index));
    onError("");
    searchRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        options.length
          ? (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) %
            options.length
          : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (trimmedQuery)
        add(
          expanded && options[activeIndex]
            ? options[activeIndex].skill
            : trimmedQuery,
        );
    } else if (event.key === "," || event.key === ";") {
      event.preventDefault();
      if (trimmedQuery) add(trimmedQuery);
    } else if (event.key === "Backspace" && !query && value.length) {
      remove(value.length - 1);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={ui.skillsPicker}>
      <div
        className={[
          ui.skillsBox,
          error ? ui.skillsBoxInvalid : "",
          disabled ? ui.skillsBoxDisabled : "",
        ].join(" ")}
        onClick={(event) => {
          if (event.target === event.currentTarget) searchRef.current?.focus();
        }}
      >
        <div className={ui.skillChips} role="list" aria-label="Kỹ năng đã chọn">
          {value.map((skill, index) => (
            <span key={skill} className={ui.skillChip} role="listitem">
              <span>{skill}</span>
              <button
                type="button"
                aria-label={"Xóa kỹ năng " + skill}
                disabled={disabled}
                onClick={() => remove(index)}
              >
                <X size={12} aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
        <input
          id={id}
          name={name}
          ref={(element) => {
            searchRef.current = element;
            inputRef(element);
          }}
          className={ui.skillsSearch}
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={expanded}
          aria-controls={expanded ? id + "-options" : undefined}
          aria-activedescendant={activeOption}
          aria-invalid={Boolean(error)}
          aria-describedby={id + "-hint" + (error ? " " + id + "-error" : "")}
          autoComplete="off"
          placeholder={
            value.length ? "Thêm kỹ năng…" : "Nhập để tìm hoặc thêm kỹ năng"
          }
          value={query}
          disabled={disabled}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onQueryChange(event.target.value);
            onError("");
            setActiveIndex(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          onBlur={(event) => {
            onBlur();
            const next = event.relatedTarget;
            const formAction =
              next?.tagName === "BUTTON" &&
              next.form === event.currentTarget.form;
            // Keep the footer in place until a save/cancel click completes.
            if (!rootRef.current?.contains(next) && !formAction) setOpen(false);
          }}
          onPaste={(event) => {
            const text = event.clipboardData.getData("text");
            if (/[,;\n\t]/.test(text)) {
              event.preventDefault();
              add(text);
            }
          }}
        />
        {(value.length > 0 || query) && (
          <button
            type="button"
            className={ui.clearSkills}
            aria-label={query ? "Xóa nội dung tìm kiếm" : "Xóa tất cả kỹ năng"}
            disabled={disabled}
            onClick={() => {
              if (!query) onChange([]);
              onQueryChange("");
              onError("");
              setOpen(false);
              searchRef.current?.focus();
            }}
          >
            <X size={13} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className={ui.skillsHelper}>
        <small id={id + "-hint"}>Tối đa 20 kỹ năng. Nhấn Enter để thêm.</small>
        <span>
          {value.length}/{MAX_SKILLS}
        </span>
      </div>
      {error && (
        <small id={id + "-error"} className={ui.fieldError} role="alert">
          {error}
        </small>
      )}
      {expanded && (
        <ul
          id={id + "-options"}
          role="listbox"
          aria-label="Gợi ý kỹ năng"
          className={ui.skillsSuggestions}
        >
          {options.map((option, index) => (
            <li
              key={option.skill}
              id={id + "-option-" + index}
              role="option"
              aria-selected={activeIndex === index}
              tabIndex={-1}
              className={activeIndex === index ? ui.activeSkillOption : ""}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => add(option.skill)}
            >
              <span>
                {option.custom ? "Thêm “" + option.skill + "”" : option.skill}
              </span>
              {activeIndex === index && <Check size={14} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
      {open && trimmedQuery && alreadySelected && (
        <p className={ui.skillsDuplicate}>Kỹ năng này đã có trong danh sách.</p>
      )}
    </div>
  );
}
