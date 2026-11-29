import { z } from "zod";

const text = (max) => z.string().trim().max(max);
const webUrl = text(500).refine((value) => {
  if (!value) return true;
  if (!/^https?:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && Boolean(url.hostname);
  } catch {
    return false;
  }
}, "Đường dẫn phải bắt đầu bằng http:// hoặc https://.");

export const accountSchema = z
  .strictObject({
    name: z.string().trim().min(2).max(100).optional(),
    phone: z
      .string()
      .trim()
      .max(25)
      .refine(
        (value) => !value || /^\+?[0-9][0-9 .()-]{5,24}$/.test(value),
        "Số điện thoại không hợp lệ.",
      )
      .optional(),
  })
  .refine(
    (details) => Object.keys(details).length > 0,
    "Hãy nhập thông tin cần cập nhật.",
  );

const studentFields = {
  university: z.string().trim().min(2).max(160),
  major: z.string().trim().min(2).max(120),
  graduationYear: z.number().int().min(2000).max(2100).nullable(),
  location: text(120),
  skills: z
    .array(z.string().trim().min(1).max(50))
    .max(20)
    .transform((skills) =>
      skills.filter(
        (skill, index) =>
          skills.findIndex(
            (item) => item.toLowerCase() === skill.toLowerCase(),
          ) === index,
      ),
    ),
  bio: text(2000),
  portfolioUrl: webUrl,
};

const companyFields = {
  name: z.string().trim().min(2).max(120),
  industry: text(120),
  address: text(240),
  website: webUrl,
  size: z.enum(["", "1-10", "11-50", "51-200", "201-500", "500+"]),
  description: text(1000),
};

export const studentProfileSchema = z.strictObject({
  ...studentFields,
  graduationYear: studentFields.graduationYear.default(null),
  location: studentFields.location.default(""),
  skills: studentFields.skills.default([]),
  bio: studentFields.bio.default(""),
  portfolioUrl: studentFields.portfolioUrl.default(""),
});

export const companyProfileSchema = z.strictObject({
  ...companyFields,
  industry: companyFields.industry.default(""),
  address: companyFields.address.default(""),
  website: companyFields.website.default(""),
  size: companyFields.size.default(""),
  description: companyFields.description.default(""),
});

const hasUpdates = (details) => Object.keys(details).length > 0;
export const studentProfilePatchSchema = z
  .strictObject(studentFields)
  .partial()
  .refine(hasUpdates, "Hãy gửi thông tin cần cập nhật.");
export const companyProfilePatchSchema = z
  .strictObject(companyFields)
  .partial()
  .refine(hasUpdates, "Hãy gửi thông tin cần cập nhật.");
