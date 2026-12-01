import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { LANGUAGE_LEVELS, STUDENT_RECORDS } from "../../constants/profile.js";
import { layout as styles, ui } from "./styles.js";

const monthLabel = (date) => date ? date.slice(5) + "/" + date.slice(0, 4) : "";

function Record({ field, item }) {
  const period = item.startDate ? `${monthLabel(item.startDate)}${item.current ? " – Hiện tại" : item.endDate ? " – " + monthLabel(item.endDate) : ""}` : "";
  const subtitle = field === "certifications" ? item.issuer : field === "employmentHistory" ? item.company : item.organization;
  return (
    <div className="min-w-0 space-y-1.5 [overflow-wrap:anywhere]">
      <h3 className="text-[15px] font-semibold leading-6 text-[#181818]">{field === "certifications" ? item.name : item.title}</h3>
      {subtitle && <p className="text-[13px] leading-6 text-[#4b5563]">{subtitle}</p>}
      {field === "employmentHistory" && (item.city || item.country) && <p className="text-xs leading-6 text-[#6b7280]">{[item.city, item.country].filter(Boolean).join(", ")}</p>}
      {(period || item.issueDate) && <p className="text-xs leading-6 text-[#6b7280]">{period || `Cấp tháng ${monthLabel(item.issueDate)}`}</p>}
      {item.description && <p className="whitespace-pre-line text-[13px] leading-7 text-[#4b5563]">{item.description}</p>}
      {item.credentialId && <p className="text-xs leading-6 text-[#6b7280]">Mã chứng chỉ: {item.credentialId}</p>}
      {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#108a00] hover:underline">Xem chứng chỉ <ExternalLink size={13} aria-hidden="true" /></a>}
    </div>
  );
}

export default function StudentSections({ profile, onEdit, onDeleteRecord, readOnly = false }) {
  const languages = profile?.languages || [];
  const sectionClass = readOnly ? "space-y-4 border-t border-[#e2e6ec] py-5 first:border-t-0" : styles.contentSection;
  return (
    <>
      <section className={sectionClass} aria-label="Ngôn ngữ">
        <div className={styles.sectionHeading}>
          <h2>Ngôn ngữ</h2>
          {!readOnly && <button type="button" className={ui.editButton} aria-label="Chỉnh sửa ngôn ngữ" title="Chỉnh sửa ngôn ngữ" onClick={() => onEdit("languages")}><Pencil size={15} aria-hidden="true" /></button>}
        </div>
        {languages.length ? (
          <div role="list" aria-label="Ngôn ngữ đã chọn" className={ui.skillList}>
            {languages.map((item) => <span role="listitem" key={item.name}>{item.name}<span className="text-[#59636f]">· {LANGUAGE_LEVELS.find((level) => level.value === item.proficiency)?.label || item.proficiency}</span></span>)}
          </div>
        ) : <p className="mt-4 text-[13px] leading-7 text-[#6b7280]">{readOnly ? "Chưa bổ sung ngôn ngữ." : "Thêm ngôn ngữ bạn có thể sử dụng và mức độ thành thạo."}</p>}
        {!readOnly && languages.length < 10 && <button type="button" className={styles.textButton} onClick={() => onEdit("languages")}><Plus size={14} aria-hidden="true" />Thêm ngôn ngữ</button>}
      </section>
      {Object.entries(STUDENT_RECORDS).map(([field, config]) => {
        const records = profile?.[field] || [];
        return (
          <section key={field} className={sectionClass} aria-label={config.title}>
            <div className={styles.sectionHeading}>
              <h2>{config.title}</h2>
              {!readOnly && <button type="button" disabled={records.length >= 20} className={ui.editButton} aria-label={`Thêm ${config.singular} mới`} title={`Thêm ${config.singular}`} onClick={() => onEdit(field)}><Plus size={16} aria-hidden="true" /></button>}
            </div>
            {records.length ? <ul className="mt-4 divide-y divide-[#e2e6ec]">
              {records.map((item, index) => <li key={`${index}:${item.name || item.title}`} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <Record field={field} item={item} />
                {!readOnly && <div className="flex shrink-0 flex-col items-center gap-2">
                  <button type="button" className={ui.editButton} aria-label={`Chỉnh sửa ${config.singular} ${item.name || item.title}`} title={`Chỉnh sửa ${config.singular}`} onClick={() => onEdit(field, index)}><Pencil size={15} aria-hidden="true" /></button>
                  <button type="button" className={ui.editButton} aria-label={`Xóa ${config.singular} ${item.name || item.title}`} title={`Xóa ${config.singular}`} onClick={() => onDeleteRecord(field, index)}><Trash2 size={15} aria-hidden="true" /></button>
                </div>}
              </li>)}
            </ul> : <p className="mt-4 text-[13px] leading-7 text-[#6b7280]">{readOnly ? `Chưa bổ sung ${config.title.toLowerCase()}.` : config.empty}</p>}
            {!readOnly && records.length < 20 && <button type="button" className={styles.textButton} onClick={() => onEdit(field)}><Plus size={14} aria-hidden="true" />Thêm {config.singular}</button>}
          </section>
        );
      })}
    </>
  );
}
