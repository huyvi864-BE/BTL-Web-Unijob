export const CROP_STAGE = 280;
export const CROP_FRAME = 240;
export const AVATAR_SIZE = 512;
export const AVATAR_MAX_BYTES = 200 * 1024;

export function constrainCrop(image, view) {
  const zoom = Math.max(1, Math.min(3, view.zoom));
  const scale = (CROP_FRAME / Math.min(image.width, image.height)) * zoom;
  const sideways = Math.abs(view.rotation % 180) === 90;
  const boundX =
    ((sideways ? image.height : image.width) * scale - CROP_FRAME) / 2;
  const boundY =
    ((sideways ? image.width : image.height) * scale - CROP_FRAME) / 2;
  return {
    ...view,
    zoom,
    x: Math.max(-boundX, Math.min(boundX, view.x)),
    y: Math.max(-boundY, Math.min(boundY, view.y)),
  };
}

export async function readAvatarFile(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
    throw new Error("Hãy chọn ảnh JPG, PNG hoặc WebP.");
  if (!file.size || file.size > 5 * 1024 * 1024)
    throw new Error("Ảnh được chọn cần có dung lượng không quá 5 MB.");
  const url = URL.createObjectURL(file);
  try {
    const element = new Image();
    element.src = url;
    await element.decode();
    const width = element.naturalWidth;
    const height = element.naturalHeight;
    if (Math.min(width, height) < 128)
      throw new Error(
        "Hãy chọn ảnh có chiều rộng và chiều cao ít nhất 128 px.",
      );
    if (width * height > 24_000_000 || Math.max(width, height) > 10000)
      throw new Error(
        "Ảnh quá lớn về kích thước. Hãy chọn ảnh nhỏ hơn 24 megapixel.",
      );
    return { url, element, width, height, name: file.name };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw new Error(
      error.message.includes("Hãy chọn") ||
        error.message.includes("Ảnh quá lớn")
        ? error.message
        : "Không đọc được ảnh này. Hãy chọn một ảnh khác.",
    );
  }
}

export async function exportAvatar(image, view) {
  const crop = constrainCrop(image, view);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = AVATAR_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Trình duyệt chưa thể xử lý ảnh. Hãy thử lại.");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);
  context.imageSmoothingQuality = "high";
  const ratio = AVATAR_SIZE / CROP_FRAME;
  const scale = (CROP_FRAME / Math.min(image.width, image.height)) * crop.zoom;
  context.translate(
    AVATAR_SIZE / 2 + crop.x * ratio,
    AVATAR_SIZE / 2 + crop.y * ratio,
  );
  context.rotate((crop.rotation * Math.PI) / 180);
  context.drawImage(
    image.element,
    (-image.width * scale * ratio) / 2,
    (-image.height * scale * ratio) / 2,
    image.width * scale * ratio,
    image.height * scale * ratio,
  );
  for (const quality of [0.9, 0.75, 0.6, 0.45]) {
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (blob && blob.size <= AVATAR_MAX_BYTES) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () =>
          reject(new Error("Không thể tạo ảnh đại diện. Hãy thử lại."));
        reader.readAsDataURL(blob);
      });
    }
  }
  throw new Error("Ảnh sau khi cắt vẫn quá lớn. Hãy chọn ảnh khác.");
}
