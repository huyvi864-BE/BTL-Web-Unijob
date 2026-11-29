import { Button, Field, FormActions, FormError } from "../FormControls.jsx";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { LoaderCircle, Save } from "lucide-react";
import { useAuth } from "../../../context/useAuth.js";
import { errorMessage } from "../../../utils/profile.js";
import EditDialog from "../EditDialog.jsx";
import { ui } from "../ui.js";

export default function AccountForm({ user, onClose }) {
  const { updateAccount } = useAuth();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    defaultValues: { name: user.name, phone: user.phone || "" },
  });

  async function submit(values) {
    setError("");
    try {
      await updateAccount({
        name: values.name.trim(),
        phone: values.phone.trim(),
      });
      onClose();
    } catch (requestError) {
      if (requestError.code !== "ERR_CANCELED")
        setError(errorMessage(requestError));
    }
  }

  return (
    <EditDialog
      title="Chỉnh sửa thông tin liên hệ"
      description="Cập nhật tên và số điện thoại dùng trên UniJob."
      onClose={onClose}
      busy={isSubmitting}
      initialField="name"
    >
      <form noValidate onSubmit={(event) => handleSubmit(submit)(event)}>
        <div className={ui.dialogBody}>
          <Field
            id="account-name"
            label={user.role === "student" ? "Họ và tên" : "Người liên hệ"}
            required
            error={errors.name?.message}
          >
            <input
              id="account-name"
              autoComplete="name"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "account-name-error" : undefined}
              {...register("name", {
                required: "Hãy nhập họ và tên.",
                validate: (value) =>
                  value.trim().length >= 2 || "Nhập ít nhất 2 ký tự.",
                maxLength: { value: 100, message: "Tối đa 100 ký tự." },
              })}
            />
          </Field>
          <Field
            id="account-phone"
            label="Số điện thoại"
            error={errors.phone?.message}
          >
            <input
              id="account-phone"
              type="tel"
              autoComplete="tel"
              placeholder="VD: 0912 345 678"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "account-phone-error" : undefined
              }
              {...register("phone", {
                validate: (value) =>
                  !value.trim() ||
                  /^\+?[0-9][0-9 .()-]{5,24}$/.test(value.trim()) ||
                  "Hãy nhập số điện thoại hợp lệ.",
              })}
            />
          </Field>
          <div className={ui.readOnlyField}>
            <span>Email đăng nhập</span>
            <p>{user.email}</p>
            <small>Email được giữ nguyên khi chỉnh sửa hồ sơ.</small>
          </div>
          <FormError message={error} />
        </div>
        <FormActions>
          <Button
            type="button"
            variant="secondary"
            disabled={isSubmitting}
            onClick={onClose}
          >
            Hủy
          </Button>
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            {isSubmitting ? (
              <LoaderCircle size={16} className={ui.spin} aria-hidden="true" />
            ) : (
              <Save size={16} aria-hidden="true" />
            )}
            {isSubmitting ? "Đang lưu…" : "Lưu thông tin liên hệ"}
          </Button>
        </FormActions>
      </form>
    </EditDialog>
  );
}
