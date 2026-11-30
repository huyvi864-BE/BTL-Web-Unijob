import { Controller, useForm, useWatch } from "react-hook-form";
import { STUDENT_RECORDS } from "../../../constants/profile.js";
import { isWebUrl } from "../../../utils/profile.js";
import EditDialog from "../EditDialog.jsx";
import MonthPicker from "../MonthPicker.jsx";
import { Button, Field, FormActions, FormError } from "../FormControls.jsx";
import { ui } from "../styles.js";

export default function RecordForm({ field, recordIndex, profile, onClose, onSave, busy, error }) {
  const config = STUDENT_RECORDS[field];
  const records = profile?.[field] || [];
  const editing = Number.isInteger(recordIndex) && Boolean(records[recordIndex]);
  const values = editing ? records[recordIndex] : config.defaults;
  const {
    register, control, handleSubmit, setValue, getValues, trigger,
    formState: { errors, isDirty },
  } = useForm({ defaultValues: Object.fromEntries(Object.keys(config.defaults).map((key) => [key, values[key] ?? config.defaults[key]])) });
  const current = useWatch({ control, name: "current", defaultValue: values.current ?? false });

  async function submit(item) {
    if (!editing && records.length >= 20) return;
    const next = records.map((record) => ({ ...record }));
    const clean = Object.fromEntries(Object.entries(item).map(([key, value]) => [key, typeof value === "string" ? value.trim() : value]));
    if (field === "employmentHistory" && clean.current) clean.endDate = "";
    if (editing) next[recordIndex] = clean;
    else next.push(clean);
    return onSave({ [field]: next });
  }

  return (
    <EditDialog title={`${editing ? "Chỉnh sửa" : "Thêm"} ${config.singular}`} description={config.description} onClose={onClose} busy={busy} initialField={config.fields[0].name}>
      <form noValidate onSubmit={handleSubmit(submit)}>
        <div className={ui.dialogBody}>
          <fieldset disabled={busy} className={ui.formGrid}>
            {config.fields.map((input) => {
              const id = `student-record-${input.name}`;
              if (input.type === "checkbox") {
                const checkbox = register(input.name);
                return (
                  <label key={input.name} className="col-span-full inline-flex items-center gap-2 text-[13px] text-[#374151]">
                    <input type="checkbox" {...checkbox} className="size-4! min-h-0! w-4! accent-[#108a00]" onChange={(event) => {
                      checkbox.onChange(event);
                      if (event.target.checked) setValue("endDate", "", { shouldDirty: true });
                      void trigger("endDate");
                    }} />
                    {input.label}
                  </label>
                );
              }
              const required = input.required || (field === "employmentHistory" && input.name === "endDate" && !current);
              const rules = {
                validate: (value) => {
                  if (input.name === "endDate" && field === "employmentHistory" && getValues("current")) return true;
                  if (required && String(value ?? "").trim().length < (input.type === "month" ? 1 : 2)) return input.type === "month" ? "Hãy chọn tháng/năm." : "Hãy nhập thông tin từ 2 ký tự.";
                  if (input.type === "url" && !isWebUrl(value)) return "Nhập đường dẫn bắt đầu bằng http:// hoặc https://.";
                  if (input.type === "month" && value && !/^(19\d{2}|20\d{2}|2100)-(0[1-9]|1[0-2])$/.test(value)) return "Chọn tháng/năm từ 1900 đến 2100.";
                  if (input.name === "endDate" && value && (!getValues("startDate") || value < getValues("startDate"))) return "Tháng kết thúc phải từ tháng bắt đầu trở đi.";
                  return true;
                },
                maxLength: input.max ? { value: input.max, message: `Tối đa ${input.max} ký tự.` } : undefined,
                deps: input.name === "startDate" ? ["endDate"] : undefined,
              };
              const accessibility = {
                id,
                "aria-invalid": Boolean(errors[input.name]),
                "aria-describedby": errors[input.name] ? id + "-error" : undefined,
              };
              if (input.type === "month") {
                return (
                  <Field key={input.name} id={id} label={input.label} required={required} wide={input.wide} error={errors[input.name]?.message}>
                    <Controller name={input.name} control={control} rules={rules} render={({ field: date }) => (
                      <MonthPicker {...accessibility} name={date.name} label={input.label} value={date.value} onChange={date.onChange} onBlur={date.onBlur} inputRef={date.ref} disabled={busy || (input.name === "endDate" && Boolean(current))} />
                    )} />
                  </Field>
                );
              }
              const attributes = { ...accessibility, maxLength: input.max, ...register(input.name, rules) };
              return (
                <Field key={input.name} id={id} label={input.label} required={required} wide={input.wide} error={errors[input.name]?.message}>
                  {input.multiline ? <textarea {...attributes} rows={5} /> : <input {...attributes} type={input.type || "text"} />}
                </Field>
              );
            })}
          </fieldset>
          <FormError message={error} />
        </div>
        <FormActions className="flex-wrap">
          <Button variant="secondary" disabled={busy} onClick={onClose}>Hủy thay đổi</Button>
          <Button type="submit" disabled={busy || !isDirty || (!editing && records.length >= 20)}>{busy ? "Đang lưu…" : "Lưu thay đổi"}</Button>
        </FormActions>
      </form>
    </EditDialog>
  );
}
