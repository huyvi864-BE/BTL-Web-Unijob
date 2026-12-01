import { Button, Field, FormActions, FormError } from "../FormControls.jsx";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { LoaderCircle, Save } from "lucide-react";
import {
  PROFILE_CONFIG,
  PROFILE_SECTIONS,
} from "../../../constants/profile.js";
import {
  appendSkills,
  isWebUrl,
  toFormValues,
} from "../../../utils/profile.js";
import SkillsInput from "../SkillsInput.jsx";
import SuggestionInput from "../SuggestionInput.jsx";
import EditDialog from "../EditDialog.jsx";
import { ui } from "../styles.js";

export default function ProfileForm({
  role,
  profile,
  onClose,
  onSave,
  busy,
  error,
  initialField,
}) {
  const config = PROFILE_CONFIG[role];
  const section = PROFILE_SECTIONS[role].find((item) =>
    item.fields.includes(initialField),
  ) || {
    fields: config.fields.map((field) => field.name),
    title: "Chỉnh sửa " + config.label.toLowerCase(),
    description: "Cập nhật các thông tin trong hồ sơ của bạn.",
  };
  const values = toFormValues(role, profile);
  const [skillQuery, setSkillQuery] = useState("");
  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    setError,
    clearErrors,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: Object.fromEntries(
      section.fields.map((field) => [field, values[field]]),
    ),
  });
  const fields = config.fields.filter((field) =>
    section.fields.includes(field.name),
  );
  const skillsOnly =
    section.fields.length === 1 && section.fields[0] === "skills";

  function submit(event) {
    event.preventDefault();
    if (section.fields.includes("skills") && skillQuery.trim()) {
      const result = appendSkills(getValues("skills"), skillQuery);
      if (result.error) {
        setError("skills", { type: "manual", message: result.error });
        return;
      }
      setValue("skills", result.skills, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setSkillQuery("");
    }
    return handleSubmit(onSave)(event);
  }

  return (
    <EditDialog
      title={section.title}
      description={section.description}
      onClose={onClose}
      busy={busy}
      initialField={initialField || section.fields[0]}
    >
      <form noValidate onSubmit={submit}>
        <div
          className={[
            ui.dialogBody,
            skillsOnly ? ui.skillsDialogBody : "",
          ].join(" ")}
        >
          {fields.some((field) => field.required) && (
            <p className={ui.requiredNote}>
              <span>*</span> Thông tin bắt buộc
            </p>
          )}
          <fieldset disabled={busy} className={ui.formGrid}>
            {fields.map((field) => {
              const id = "profile-" + field.name;
              if (field.name === "skills") {
                return (
                  <Field key={field.name} id={id} label="Kỹ năng của bạn" wide>
                    <Controller
                      name="skills"
                      control={control}
                      rules={{
                        validate: (skills) =>
                          (skills.length <= 20 &&
                            skills.every(
                              (skill) => skill.trim() && skill.length <= 50,
                            )) ||
                          "Tối đa 20 kỹ năng, mỗi kỹ năng 50 ký tự.",
                      }}
                      render={({ field: input }) => (
                        <SkillsInput
                          id={id}
                          name={input.name}
                          value={input.value}
                          onChange={input.onChange}
                          onBlur={input.onBlur}
                          inputRef={input.ref}
                          disabled={busy}
                          query={skillQuery}
                          onQueryChange={setSkillQuery}
                          error={errors.skills?.message}
                          onError={(message) =>
                            message
                              ? setError("skills", { type: "manual", message })
                              : clearErrors("skills")
                          }
                        />
                      )}
                    />
                  </Field>
                );
              }
              const rules = {
                required: field.required ? "Hãy nhập thông tin này." : false,
                maxLength: field.max
                  ? {
                      value: field.max,
                      message: "Tối đa " + field.max + " ký tự.",
                    }
                  : undefined,
                validate: (value) => {
                  if (field.required && value.trim().length < (field.min || 1))
                    return "Nhập ít nhất " + (field.min || 1) + " ký tự.";
                  if (field.type === "url" && !isWebUrl(value))
                    return "Nhập đường dẫn bắt đầu bằng http:// hoặc https://.";
                  if (
                    field.name === "graduationYear" &&
                    value !== "" &&
                    (!Number.isInteger(Number(value)) ||
                      Number(value) < 2000 ||
                      Number(value) > 2100)
                  )
                    return "Nhập năm từ 2000 đến 2100.";
                  return true;
                },
              };
              if (field.suggestions) {
                return (
                  <Field
                    key={field.name}
                    id={id}
                    label={field.label}
                    wide={field.wide || fields.length === 1}
                  >
                    <Controller
                      name={field.name}
                      control={control}
                      rules={rules}
                      render={({ field: input }) => (
                        <SuggestionInput
                          id={id}
                          name={input.name}
                          kind={field.suggestions}
                          value={input.value}
                          onChange={input.onChange}
                          onBlur={input.onBlur}
                          inputRef={input.ref}
                          disabled={busy}
                          placeholder={field.placeholder}
                          maxLength={field.max}
                          error={errors[field.name]?.message}
                        />
                      )}
                    />
                  </Field>
                );
              }
              const common = {
                id,
                placeholder: field.placeholder,
                "aria-invalid": Boolean(errors[field.name]),
                "aria-describedby": errors[field.name]
                  ? id + "-error"
                  : undefined,
                ...register(field.name, rules),
              };
              return (
                <Field
                  key={field.name}
                  id={id}
                  label={field.label}
                  required={field.required}
                  wide={field.wide || fields.length === 1}
                  error={errors[field.name]?.message}
                >
                  {field.options ? (
                    <select {...common}>
                      {field.options.map((value) => (
                        <option key={value} value={value}>
                          {value ? value + " nhân sự" : "Chọn quy mô"}
                        </option>
                      ))}
                    </select>
                  ) : field.multiline ? (
                    <textarea {...common} rows={6} />
                  ) : (
                    <input
                      {...common}
                      type={field.type || "text"}
                      min={field.type === "number" ? 2000 : undefined}
                      max={field.type === "number" ? 2100 : undefined}
                    />
                  )}
                </Field>
              );
            })}
          </fieldset>
          <FormError message={error} />
        </div>
        <FormActions>
          <Button
            type="button"
            variant="secondary"
            disabled={busy}
            onClick={onClose}
          >
            Hủy thay đổi
          </Button>
          <Button
            type="submit"
            disabled={busy || (!isDirty && !skillQuery.trim())}
          >
            {busy ? (
              <LoaderCircle size={16} className={ui.spin} aria-hidden="true" />
            ) : (
              <Save size={16} aria-hidden="true" />
            )}
            {busy ? "Đang lưu…" : skillsOnly ? "Lưu kỹ năng" : "Lưu thay đổi"}
          </Button>
        </FormActions>
      </form>
    </EditDialog>
  );
}
