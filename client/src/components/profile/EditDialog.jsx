import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ui } from "./styles.js";

export default function EditDialog({
  title,
  description,
  children,
  onClose,
  busy,
  initialField,
  wide = false,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    if (initialField)
      dialog.querySelector('[name="' + initialField + '"]')?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [initialField]);

  return (
    <dialog
      ref={dialogRef}
      className={[ui.dialog, wide ? ui.previewDialog : ""].join(" ")}
      aria-labelledby="profile-dialog-title"
      aria-describedby="profile-dialog-description"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div className={ui.dialogSurface}>
        <header className={ui.dialogHeader}>
          <div>
            <h2 id="profile-dialog-title">{title}</h2>
            <p id="profile-dialog-description">{description}</p>
          </div>
          <button
            type="button"
            className={ui.closeButton}
            aria-label="Đóng cửa sổ"
            disabled={busy}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
