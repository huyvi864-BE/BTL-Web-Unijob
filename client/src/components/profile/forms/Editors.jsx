import AvatarEditor from "../AvatarEditor.jsx";
import EditDialog from "../EditDialog.jsx";
import { Button, FormActions, FormError } from "../FormControls.jsx";
import { ui } from "../ui.js";
import AccountForm from "./AccountForm.jsx";
import ProfileForm from "./ProfileForm.jsx";
import Preview from "./Preview.jsx";

export default function Editors({
  editor,
  previewOpen,
  role,
  user,
  profile,
  busy,
  error,
  onClose,
  onClosePreview,
  onSave,
  onDelete,
}) {
  return (
    <>
      {previewOpen && (
        <Preview
          role={role}
          user={user}
          profile={profile}
          onClose={onClosePreview}
        />
      )}
      {editor?.type === "avatar" && <AvatarEditor onClose={onClose} />}
      {editor?.type === "account" && (
        <AccountForm user={user} onClose={onClose} />
      )}
      {editor?.type === "profile" && (
        <ProfileForm
          key={editor.field || "all"}
          role={role}
          profile={profile}
          initialField={editor.field}
          onClose={onClose}
          onSave={onSave}
          busy={Boolean(busy)}
          error={error}
        />
      )}
      {editor?.type === "delete" && (
        <EditDialog
          title="Xóa hồ sơ chi tiết?"
          description="Bạn có thể tạo lại hồ sơ sau khi xóa."
          busy={Boolean(busy)}
          onClose={onClose}
        >
          <div className={ui.dialogBody}>
            <p className={ui.deleteDescription}>
              Nội dung hồ sơ chi tiết sẽ bị xóa. Tài khoản, thông tin liên hệ,
              tin tuyển dụng và đơn ứng tuyển vẫn được giữ lại.
            </p>
            <FormError message={error} />
          </div>
          <FormActions>
            <Button
              variant="secondary"
              disabled={Boolean(busy)}
              onClick={onClose}
            >
              Giữ lại hồ sơ
            </Button>
            <Button
              variant="danger"
              disabled={Boolean(busy)}
              onClick={onDelete}
            >
              {busy ? "Đang xóa…" : "Xác nhận xóa"}
            </Button>
          </FormActions>
        </EditDialog>
      )}
    </>
  );
}
