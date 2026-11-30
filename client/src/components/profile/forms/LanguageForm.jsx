import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { LANGUAGE_LEVELS } from "../../../constants/profile.js";
import EditDialog from "../EditDialog.jsx";
import SuggestionInput from "../SuggestionInput.jsx";
import { Button, Field, FormActions, FormError } from "../FormControls.jsx";
import { ui } from "../styles.js";

export default function LanguageForm({ profile, onClose, onSave, busy, error }) {
  const {
    register, control, handleSubmit, setError, clearErrors,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: { languages: profile?.languages?.length
      ? profile.languages.map(({ name, proficiency }) => ({ name, proficiency }))
      : [{ name: "", proficiency: "" }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "languages" });

  function submit(values) {
    const languages = values.languages.map((item) => ({ ...item, name: item.name.trim() }));
    const keys = languages.map((item) => item.name.normalize("NFKC").replace(/\s+/g, " ").toLocaleLowerCase("vi"));
    if (new Set(keys).size !== keys.length) {
      setError("root", { message: "Mỗi ngôn ngữ chỉ được thêm một lần." });
      return;
    }
    return onSave({ languages });
  }

  return (
    <EditDialog title="Ngôn ngữ" description="Thêm ngôn ngữ và mức độ sử dụng của bạn. Có thể tìm trong gợi ý hoặc nhập ngôn ngữ khác." onClose={onClose} busy={busy} initialField="languages.0.name">
      <form noValidate onSubmit={handleSubmit(submit)}>
        <div className={ui.dialogBody}>
          <fieldset disabled={busy} onChange={() => clearErrors("root")} className="space-y-5">
            {fields.map((item, index) => (
              <div key={item.id} className="ui-formGrid grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-start gap-3 border-b border-[#e2e6ec] pb-5 max-[600px]:grid-cols-1">
                <Field id={`language-${index}`} label={`Ngôn ngữ ${index + 1}`} required>
                  <Controller name={`languages.${index}.name`} control={control} rules={{ validate: (value) => value.trim().length >= 2 || "Nhập tên ngôn ngữ từ 2 ký tự.", maxLength: { value: 80, message: "Tối đa 80 ký tự." } }} render={({ field }) => (
                    <SuggestionInput id={`language-${index}`} name={field.name} kind="language" value={field.value} onChange={field.onChange} onBlur={field.onBlur} inputRef={field.ref} disabled={busy} maxLength={80} placeholder="VD: Tiếng Anh" error={errors.languages?.[index]?.name?.message} />
                  )} />
                </Field>
                <Field id={`proficiency-${index}`} label={`Mức độ sử dụng ${index + 1}`} required error={errors.languages?.[index]?.proficiency?.message}>
                  <select className="h-11 [color-scheme:light]" id={`proficiency-${index}`} aria-invalid={Boolean(errors.languages?.[index]?.proficiency)} aria-describedby={errors.languages?.[index]?.proficiency ? `proficiency-${index}-error` : undefined}
                    {...register(`languages.${index}.proficiency`, { required: "Hãy chọn mức độ sử dụng." })}>
                    <option value="">Chọn mức độ</option>
                    {LANGUAGE_LEVELS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </Field>
                <button type="button" aria-label={`Xóa ngôn ngữ ${index + 1}`} title="Xóa ngôn ngữ" onClick={() => { remove(index); clearErrors("root"); }} className={`${ui.editButton} mt-[34px] max-[600px]:mt-0 max-[600px]:justify-self-end`}>
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            ))}
            <button type="button" disabled={fields.length >= 10} onClick={() => append({ name: "", proficiency: "" })} className="inline-flex items-center gap-2 text-[13px] font-medium text-[#108a00] disabled:opacity-50">
              <Plus size={16} aria-hidden="true" /> Thêm ngôn ngữ
            </button>
            <p className="text-xs leading-6 text-[#6b7280]">Tối đa 10 ngôn ngữ. Ngôn ngữ được lưu riêng với kỹ năng chuyên môn.</p>
          </fieldset>
          <FormError message={errors.root?.message || error} />
        </div>
        <FormActions>
          <Button variant="secondary" disabled={busy} onClick={onClose}>Hủy thay đổi</Button>
          <Button type="submit" disabled={busy || !isDirty}>{busy ? "Đang lưu…" : "Lưu ngôn ngữ"}</Button>
        </FormActions>
      </form>
    </EditDialog>
  );
}
