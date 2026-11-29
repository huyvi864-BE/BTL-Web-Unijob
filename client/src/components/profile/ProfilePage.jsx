import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../context/useAuth.js";
import useProfile from "../../hooks/useProfile.js";
import ProfileLayout from "./ProfileLayout.jsx";
import Editors from "./forms/Editors.jsx";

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

  function openEditor(type, field) {
    if (type === "profile" && data.loadState !== "ready") return;
    data.clearError();
    setEditor({ type, field });
  }

  async function save(values) {
    if (
      await data.saveProfile(values, { partial: Boolean(activeEditor?.field) })
    )
      closeEditor();
  }

  async function remove() {
    if (await data.removeProfile()) closeEditor();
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
        onEdit={(field) => openEditor("profile", field)}
        onAccount={() => openEditor("account")}
        onAvatar={() => openEditor("avatar")}
        onPreview={() => setPreviewOpen(true)}
        onDelete={() => openEditor("delete")}
      />
      <Editors
        editor={activeEditor}
        previewOpen={previewOpen}
        role={role}
        user={user}
        profile={data.profile}
        busy={data.busy}
        error={data.error}
        onClose={closeEditor}
        onClosePreview={() => setPreviewOpen(false)}
        onSave={save}
        onDelete={remove}
      />
    </>
  );
}
