import { Button, FormActions, FormError } from "./FormControls.jsx";
// Lucian UX/UI Prompt #069 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#069
import { useEffect, useRef, useState } from "react";
import {
  ImagePlus,
  LoaderCircle,
  RotateCw,
  Save,
  Trash2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useAuth } from "../../context/useAuth.js";
import Avatar from "../common/Avatar.jsx";
import EditDialog from "./EditDialog.jsx";
import {
  constrainCrop,
  CROP_FRAME,
  CROP_STAGE,
  exportAvatar,
  readAvatarFile,
} from "./avatarCrop.js";
import { crop as avatarClasses } from "./styles.js";
import { ui } from "./ui.js";

const initialView = { x: 0, y: 0, zoom: 1, rotation: 0 };

export default function AvatarEditor({ onClose }) {
  const { user, updateAvatar, removeAvatar } = useAuth();
  const [image, setImage] = useState(null);
  const [view, setView] = useState(initialView);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [moving, setMoving] = useState(false);
  const inputRef = useRef(null);
  const cropRef = useRef(null);
  const dragRef = useRef(null);
  const imageUrl = useRef(null);
  const generation = useRef(0);
  const mounted = useRef(true);
  const controllerRef = useRef(null);
  const wheelTimer = useRef(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      generation.current += 1;
      if (imageUrl.current) URL.revokeObjectURL(imageUrl.current);
      clearTimeout(wheelTimer.current);
      controllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const crop = cropRef.current;
    if (!crop || !image) return;
    function wheel(event) {
      if (busy || dragRef.current) return;
      event.preventDefault();
      setMoving(true);
      setView((current) =>
        constrainCrop(image, {
          ...current,
          zoom: current.zoom * (event.deltaY < 0 ? 1.06 : 0.94),
        }),
      );
      clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => setMoving(false), 120);
    }
    crop.addEventListener("wheel", wheel, { passive: false });
    return () => crop.removeEventListener("wheel", wheel);
  }, [image, busy]);

  async function chooseFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const attempt = ++generation.current;
    setError("");
    setBusy("loading");
    try {
      const loaded = await readAvatarFile(file);
      if (!mounted.current || generation.current !== attempt) {
        URL.revokeObjectURL(loaded.url);
        return;
      }
      if (imageUrl.current) URL.revokeObjectURL(imageUrl.current);
      imageUrl.current = loaded.url;
      clearTimeout(wheelTimer.current);
      setMoving(false);
      setImage(loaded);
      setView(initialView);
    } catch (fileError) {
      if (mounted.current && generation.current === attempt)
        setError(fileError.message);
    } finally {
      if (mounted.current && generation.current === attempt) setBusy("");
    }
  }

  function adjust(changes) {
    if (image && !busy)
      setView((current) => constrainCrop(image, { ...current, ...changes }));
  }

  function pointerDown(event) {
    if (!image || busy || event.button !== 0 || dragRef.current) return;
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: view.x,
      y: view.y,
    };
    setMoving(true);
  }

  function pointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId || busy) return;
    const ratio =
      CROP_STAGE / event.currentTarget.getBoundingClientRect().width;
    adjust({
      x: drag.x + (event.clientX - drag.startX) * ratio,
      y: drag.y + (event.clientY - drag.startY) * ratio,
    });
  }

  function pointerUp(event) {
    if (dragRef.current?.id !== event.pointerId) return;
    dragRef.current = null;
    setMoving(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  }

  function keyDown(event) {
    if (!image || busy) return;
    const step = event.shiftKey ? 20 : 6;
    const changes = {
      ArrowLeft: { x: view.x - step },
      ArrowRight: { x: view.x + step },
      ArrowUp: { y: view.y - step },
      ArrowDown: { y: view.y + step },
      "+": { zoom: view.zoom + 0.1 },
      "=": { zoom: view.zoom + 0.1 },
      "-": { zoom: view.zoom - 0.1 },
    }[event.key];
    if (changes) {
      event.preventDefault();
      adjust(changes);
    }
  }

  async function save(remove = false) {
    if (busy || controllerRef.current || (!remove && !image)) return;
    const controller = new AbortController();
    controllerRef.current = controller;
    setBusy(remove ? "removing" : "saving");
    setError("");
    try {
      if (remove) await removeAvatar({ signal: controller.signal });
      else {
        const dataUrl = await exportAvatar(image, view);
        if (controller.signal.aborted) return;
        await updateAvatar(dataUrl, { signal: controller.signal });
      }
      if (mounted.current && !controller.signal.aborted) {
        onClose();
      }
    } catch (saveError) {
      if (
        mounted.current &&
        !controller.signal.aborted &&
        saveError.code !== "ERR_CANCELED"
      )
        setError(
          saveError.response?.data?.error?.message ||
            (saveError.isAxiosError
              ? "Chưa kết nối được máy chủ. Hãy thử lưu lại."
              : saveError.message) ||
            "Chưa lưu được ảnh. Hãy thử lại.",
        );
    } finally {
      if (controllerRef.current === controller) controllerRef.current = null;
      if (mounted.current && !controller.signal.aborted) setBusy("");
    }
  }

  const imageScale = image
    ? (CROP_FRAME / Math.min(image.width, image.height)) * view.zoom
    : 1;
  return (
    <EditDialog
      title="Ảnh đại diện"
      description="Chọn ảnh và căn khuôn hình theo cách bạn muốn."
      onClose={onClose}
      busy={Boolean(busy)}
    >
      <div className={[ui.dialogBody, avatarClasses.body].join(" ")}>
        <div className={avatarClasses.identity}>
          <span className={avatarClasses.currentAvatar} aria-hidden="true">
            <Avatar src={user.avatarUrl} name={user.name} />
          </span>
          <div>
            <strong>{user.name}</strong>
            <span>Ảnh dùng chung cho hồ sơ và tài khoản</span>
          </div>
        </div>
        <input
          ref={inputRef}
          className={avatarClasses.fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-label="Chọn tệp ảnh đại diện"
          disabled={Boolean(busy)}
          onChange={chooseFile}
        />
        <div
          ref={cropRef}
          className={[
            avatarClasses.crop,
            moving ? avatarClasses.moving : "",
            image ? avatarClasses.hasImage : "",
          ].join(" ")}
          tabIndex={image && !busy ? 0 : -1}
          role="application"
          aria-roledescription="Trình cắt ảnh"
          aria-label="Căn ảnh đại diện"
          aria-describedby="avatar-crop-hint"
          aria-busy={Boolean(busy)}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={pointerUp}
          onPointerCancel={pointerUp}
          onKeyDown={keyDown}
        >
          {image ? (
            <>
              <div
                className={avatarClasses.imageLayer}
                style={{
                  transform: `translate(${(view.x / CROP_STAGE) * 100}%, ${(view.y / CROP_STAGE) * 100}%) rotate(${view.rotation}deg)`,
                }}
              >
                <img
                  src={image.url}
                  alt="Ảnh đang căn chỉnh"
                  draggable={false}
                  style={{
                    width:
                      ((image.width * imageScale) / CROP_STAGE) * 100 + "%",
                    height:
                      ((image.height * imageScale) / CROP_STAGE) * 100 + "%",
                  }}
                />
              </div>
              <span className={avatarClasses.shade} />
              <span className={avatarClasses.grid} />
              <span className={avatarClasses.ring} />
            </>
          ) : (
            <button
              type="button"
              className={avatarClasses.uploadPrompt}
              disabled={Boolean(busy)}
              onClick={() => inputRef.current?.click()}
            >
              <ImagePlus size={35} strokeWidth={1.4} aria-hidden="true" />
              <strong>Chọn ảnh từ máy</strong>
              <span>JPG, PNG, WebP · Tối đa 5 MB</span>
            </button>
          )}
          {busy && (
            <div className={avatarClasses.processing} role="status">
              <LoaderCircle size={22} className={ui.spin} aria-hidden="true" />
              <span>
                {busy === "loading"
                  ? "Đang đọc ảnh…"
                  : busy === "removing"
                    ? "Đang xóa ảnh…"
                    : "Đang lưu ảnh…"}
              </span>
            </div>
          )}
        </div>
        <div className={avatarClasses.tools}>
          <ZoomOut size={18} aria-hidden="true" />
          <input
            type="range"
            min="100"
            max="300"
            step="1"
            value={Math.round(view.zoom * 100)}
            disabled={!image || Boolean(busy)}
            aria-label="Phóng to ảnh"
            aria-valuetext={Math.round(view.zoom * 100) + "%"}
            style={{ "--zoom-fill": ((view.zoom - 1) / 2) * 100 + "%" }}
            onChange={(event) =>
              adjust({ zoom: Number(event.target.value) / 100 })
            }
          />
          <ZoomIn size={18} aria-hidden="true" />
          <button
            type="button"
            aria-label="Xoay ảnh 90 độ"
            title="Xoay ảnh 90 độ"
            disabled={!image || Boolean(busy)}
            onClick={() => adjust({ rotation: view.rotation + 90, x: 0, y: 0 })}
          >
            <RotateCw size={18} aria-hidden="true" />
          </button>
        </div>
        <p id="avatar-crop-hint" className={avatarClasses.hint}>
          Kéo ảnh để căn chỉnh. Phóng to bằng thanh trượt hoặc con lăn chuột.
          <br />
          Bàn phím: phím mũi tên để di chuyển, + / − để phóng to hoặc thu nhỏ.
        </p>
        {image && (
          <button
            type="button"
            className={avatarClasses.anotherPhoto}
            disabled={Boolean(busy)}
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus size={15} aria-hidden="true" />
            Chọn ảnh khác
          </button>
        )}
        <FormError message={error} />
      </div>
      <FormActions className={avatarClasses.footer}>
        {user.avatarUrl && (
          <button
            type="button"
            className={avatarClasses.remove}
            disabled={Boolean(busy)}
            onClick={() => save(true)}
          >
            <Trash2 size={15} aria-hidden="true" />
            Xóa ảnh hiện tại
          </button>
        )}
        <Button
          type="button"
          variant="secondary"
          disabled={Boolean(busy)}
          onClick={onClose}
        >
          Hủy
        </Button>
        <Button
          type="button"
          disabled={!image || Boolean(busy)}
          onClick={() => save()}
        >
          {busy === "saving" ? (
            <LoaderCircle size={16} className={ui.spin} aria-hidden="true" />
          ) : (
            <Save size={16} aria-hidden="true" />
          )}
          Lưu ảnh đại diện
        </Button>
      </FormActions>
    </EditDialog>
  );
}
