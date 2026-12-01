import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../context/useAuth.js";
import useProfile from "../../hooks/useProfile.js";
import ProfileLayout from "../../components/profile/Layout.jsx";
import AvatarEditor from "../../components/profile/AvatarEditor.jsx";
import EditDialog from "../../components/profile/EditDialog.jsx";
import { Button, FormActions, FormError } from "../../components/profile/FormControls.jsx";
import { ui } from "../../components/profile/styles.js";
import AccountForm from "../../components/profile/forms/AccountForm.jsx";
import ProfileForm from "../../components/profile/forms/ProfileForm.jsx";
import Preview from "../../components/profile/forms/Preview.jsx";
import LanguageForm from "../../components/profile/forms/LanguageForm.jsx";
import RecordForm from "../../components/profile/forms/RecordForm.jsx";
import { STUDENT_RECORDS } from "../../constants/profile.js";

export default function ProfilePage({ role }) {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const data = useProfile(role, user.id);
  const [editor, setEditor] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const requested = ["edit-contact", "edit-avatar"].includes(
    location.state?.profileAction,
  );
  const activeEditor = requested
    ? {
        type:
          location.state.profileAction === "edit-avatar" ? "avatar" : "account",
      }
    : editor;
  const busy = Boolean(data.busy);
  const recordConfig = role === "student" && activeEditor?.type === "delete-record"
    ? STUDENT_RECORDS[activeEditor.field] : null;
  const recordToDelete = recordConfig
    ? data.profile?.[activeEditor.field]?.[activeEditor.recordIndex] : null;
  const languageEditor = role === "student" && activeEditor?.field === "languages";
  const recordEditor = role === "student" && Boolean(STUDENT_RECORDS[activeEditor?.field]);

  function closeEditor() {
    setEditor(null);
    if (requested) {
      const { profileAction: _action, ...remainingState } = location.state;
      navigate(location.pathname + location.search + location.hash, {
        replace: true,
        state: Object.keys(remainingState).length ? remainingState : null,
      });
    }
  }

  function openEditor(type, field, recordIndex) {
    if ((type === "profile" || type === "delete-record") && data.loadState !== "ready") return;
    if (type === "delete-record" && (role !== "student" || !STUDENT_RECORDS[field] || !Number.isInteger(recordIndex) || !data.profile?.[field]?.[recordIndex])) return;
    data.clearError();
    setEditor({ type, field, recordIndex });
  }

  async function save(values) {
    if (
      await data.saveProfile(values, { partial: Boolean(activeEditor?.field) })
    )
      closeEditor();
  }

  async function remove() {
    if (activeEditor?.type === "delete-record") {
      if (!recordToDelete) return;
      const records = data.profile[activeEditor.field].filter((_record, index) => index !== activeEditor.recordIndex);
      if (await data.saveProfile({ [activeEditor.field]: records }, { partial: true })) closeEditor();
      return;
    }
    if (activeEditor?.type === "delete" && await data.removeProfile()) closeEditor();
  }

  return (
    <>
      <ProfileLayout
        role={role}
        user={user}
        profile={data.profile}
        loadState={data.loadState}
        loadError={data.loadError}
        retry={data.retry}
        onEdit={(field, recordIndex) => openEditor("profile", field, recordIndex)}
        onAccount={() => openEditor("account")}
        onAvatar={() => openEditor("avatar")}
        onPreview={() => setPreviewOpen(true)}
        onDelete={() => openEditor("delete")}
        onDeleteRecord={(field, index) => openEditor("delete-record", field, index)}
      />
      {previewOpen && (
        <Preview
          role={role}
          user={user}
          profile={data.profile}
          onClose={() => setPreviewOpen(false)}
        />
      )}
      {activeEditor?.type === "avatar" && <AvatarEditor onClose={closeEditor} />}
      {activeEditor?.type === "account" && (
        <AccountForm user={user} onClose={closeEditor} />
      )}
      {activeEditor?.type === "profile" && languageEditor && (
        <LanguageForm profile={data.profile} onClose={closeEditor} onSave={save} busy={busy} error={data.error} />
      )}
      {activeEditor?.type === "profile" && recordEditor && (
        <RecordForm key={`${activeEditor.field}:${activeEditor.recordIndex ?? "new"}`} field={activeEditor.field} recordIndex={activeEditor.recordIndex} profile={data.profile} onClose={closeEditor} onSave={save} busy={busy} error={data.error} />
      )}
      {activeEditor?.type === "profile" && !languageEditor && !recordEditor && (
        <ProfileForm
          key={activeEditor.field || "all"}
          role={role}
          profile={data.profile}
          initialField={activeEditor.field}
          onClose={closeEditor}
          onSave={save}
          busy={busy}
          error={data.error}
        />
      )}
      {(activeEditor?.type === "delete" || recordToDelete) && (
        <EditDialog
          title={recordConfig ? `Xóa ${recordConfig.singular}?` : "Xóa hồ sơ chi tiết?"}
          description={recordConfig ? recordToDelete.name || recordToDelete.title : "Bạn có thể tạo lại hồ sơ sau khi xóa."}
          busy={busy}
          onClose={closeEditor}
        >
          <div className={ui.dialogBody}>
            <p className={ui.deleteDescription}>
              {recordConfig
                ? `Bạn muốn xóa ${recordConfig.singular} này khỏi hồ sơ?`
                : "Nội dung hồ sơ chi tiết sẽ bị xóa. Tài khoản, thông tin liên hệ, tin tuyển dụng và đơn ứng tuyển vẫn được giữ lại."}
            </p>
            <FormError message={data.error} />
          </div>
          <FormActions>
            <Button
              variant="secondary"
              disabled={busy}
              onClick={closeEditor}
            >
              {recordConfig ? "Hủy" : "Giữ lại hồ sơ"}
            </Button>
            <Button
              variant="danger"
              disabled={busy}
              onClick={remove}
            >
              {busy ? "Đang xóa…" : "Xác nhận xóa"}
            </Button>
          </FormActions>
        </EditDialog>
      )}
    </>
  );
}
