import { Button, FormActions } from "../FormControls.jsx";
import {
  Building2,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import EditDialog from "../EditDialog.jsx";
import Avatar from "../../common/Avatar.jsx";
import StudentSections from "../StudentSections.jsx";
import { preview, ui } from "../styles.js";

export default function Preview({ role, profile, user, onClose }) {
  const student = role === "student";
  const title = student ? user.name : profile?.name || user.name;
  const biography = student ? profile?.bio : profile?.description;
  const url = student ? profile?.portfolioUrl : profile?.website;
  const facts = student
    ? [
        ["Trường đang theo học", profile?.university],
        ["Ngành học", profile?.major],
        ["Năm tốt nghiệp dự kiến", profile?.graduationYear],
      ]
    : [
        ["Tên doanh nghiệp", profile?.name],
        ["Lĩnh vực hoạt động", profile?.industry],
        ["Quy mô nhân sự", profile?.size ? profile.size + " nhân sự" : ""],
        ["Địa chỉ", profile?.address],
      ];
  return (
    <EditDialog
      title="Hồ sơ chi tiết"
      description="Bản xem đầy đủ các thông tin bạn đã lưu trên UniJob."
      onClose={onClose}
      wide
    >
      <div className={ui.dialogBody}>
        <div className={preview.previewIdentity}>
          <div className={ui.avatar} aria-hidden="true">
            <Avatar src={user.avatarUrl} name={title} />
          </div>
          <div>
            <span className={ui.roleLabel}>
              {student ? "Hồ sơ sinh viên" : "Hồ sơ doanh nghiệp"}
            </span>
            <h3>{title}</h3>
            {!student && (
              <p>
                <MapPin size={15} aria-hidden="true" />
                {profile?.address || "Chưa cập nhật địa chỉ"}
              </p>
            )}
          </div>
        </div>
        <div className={preview.previewGrid}>
          <section>
            <h3>
              <Mail size={18} aria-hidden="true" />
              Thông tin liên hệ
            </h3>
            <dl>
              <div>
                <dt>{student ? "Họ và tên" : "Người liên hệ"}</dt>
                <dd>{user.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Số điện thoại</dt>
                <dd>{user.phone || "Chưa bổ sung"}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h3>
              {student ? (
                <GraduationCap size={18} aria-hidden="true" />
              ) : (
                <Building2 size={18} aria-hidden="true" />
              )}
              {student ? "Học vấn & định hướng" : "Thông tin doanh nghiệp"}
            </h3>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value || "Chưa bổ sung"}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className={preview.previewWide}>
            <h3>
              {!student && <FileText size={18} aria-hidden="true" />}
              {student ? "Giới thiệu bản thân" : "Giới thiệu doanh nghiệp"}
            </h3>
            <p className={ui.biography}>
              {biography || "Chưa bổ sung nội dung giới thiệu."}
            </p>
          </section>
          {student && (
            <section className={preview.previewWide}>
              <h3>
                Kỹ năng
              </h3>
              {profile?.skills?.length ? (
                <div className={ui.skillList}>
                  {profile.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              ) : (
                <p className={ui.muted}>Chưa bổ sung kỹ năng.</p>
              )}
            </section>
          )}
          <section className={preview.previewWide}>
            <h3>
              {!student && <Globe size={18} aria-hidden="true" />}
              {student ? "Portfolio & dự án" : "Website doanh nghiệp"}
            </h3>
            {url ? (
              <a
                className={preview.previewUrl}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {url}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <p className={ui.muted}>Chưa bổ sung đường dẫn.</p>
            )}
          </section>
          {student && <div className={preview.previewWide}><StudentSections profile={profile} readOnly /></div>}
        </div>
      </div>
      <FormActions>
        <Button type="button" onClick={onClose}>
          Đóng
        </Button>
      </FormActions>
    </EditDialog>
  );
}
