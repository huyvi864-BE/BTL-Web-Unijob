import { z } from "zod";

export const AVATAR_MAX_BYTES = 200 * 1024;
export const AVATAR_PREFIX = "data:image/jpeg;base64,";
export const AVATAR_MAX_LENGTH =
  AVATAR_PREFIX.length + Math.ceil(AVATAR_MAX_BYTES / 3) * 4;

function jpegDimensions(bytes) {
  let offset = 2;
  while (offset + 3 < bytes.length) {
    if (bytes[offset] !== 0xff) return null;
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset++];
    if (marker === 0xda || marker === 0xd9) return null;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
    if (offset + 2 > bytes.length) return null;
    const length = bytes.readUInt16BE(offset);
    if (length < 2 || offset + length > bytes.length) return null;
    if ([0xc0, 0xc1, 0xc2].includes(marker)) {
      if (length < 8 || bytes[offset + 2] !== 8) return null;
      return {
        width: bytes.readUInt16BE(offset + 5),
        height: bytes.readUInt16BE(offset + 3),
      };
    }
    offset += length;
  }
  return null;
}

export function isValidAvatar(value) {
  if (
    typeof value !== "string" ||
    !value.startsWith(AVATAR_PREFIX) ||
    value.length > AVATAR_MAX_LENGTH
  )
    return false;
  const encoded = value.slice(AVATAR_PREFIX.length);
  if (
    !encoded ||
    encoded.length % 4 !== 0 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)
  )
    return false;
  const bytes = Buffer.from(encoded, "base64");
  if (
    bytes.length < 20 ||
    bytes.length > AVATAR_MAX_BYTES ||
    bytes[0] !== 0xff ||
    bytes[1] !== 0xd8 ||
    bytes[2] !== 0xff ||
    bytes.at(-2) !== 0xff ||
    bytes.at(-1) !== 0xd9
  )
    return false;
  const dimensions = jpegDimensions(bytes);
  return dimensions?.width === 512 && dimensions.height === 512;
}

export const avatarSchema = z.strictObject({
  avatarUrl: z
    .string()
    .max(AVATAR_MAX_LENGTH)
    .refine(
      isValidAvatar,
      "Ảnh sau khi cắt phải là JPEG 512 × 512, tối đa 200 KB.",
    ),
});
