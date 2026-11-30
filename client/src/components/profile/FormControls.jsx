import { ui } from "./styles.js";

const variants = {
  primary: ui.primaryButton,
  secondary: ui.secondaryButton,
  danger: ui.dangerButton,
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={[variants[variant], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function FormActions({ children, className = "" }) {
  return (
    <footer className={[ui.dialogFooter, className].filter(Boolean).join(" ")}>
      {children}
    </footer>
  );
}

export function FormError({ message }) {
  return message ? (
    <p className={ui.errorNotice} role="alert">
      {message}
    </p>
  ) : null;
}

export function Field({
  id,
  label,
  required = false,
  wide = false,
  error,
  children,
}) {
  return (
    <div
      className={[ui.field, wide ? ui.wideField : ""].filter(Boolean).join(" ")}
    >
      <label htmlFor={id}>
        {label}
        {required && <b> *</b>}
      </label>
      {children}
      {error && (
        <small id={id + "-error"} className={ui.fieldError}>
          {error}
        </small>
      )}
    </div>
  );
}
