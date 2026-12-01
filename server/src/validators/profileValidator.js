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

const month = z.string().regex(/^(19\d{2}|20\d{2}|2100)-(0[1-9]|1[0-2])$/, 'Tháng/năm không hợp lệ.');
const optionalMonth = z.union([z.literal(''), month]).default('');
const language = z.strictObject({
  name: z.string().trim().min(2).max(80),
  proficiency: z.enum(['basic', 'conversational', 'fluent', 'native']),
});
const certification = z.strictObject({
  name: z.string().trim().min(2).max(120),
  issuer: text(160).default(''),
  issueDate: optionalMonth,
  credentialId: text(100).default(''),
  url: webUrl.default(''),
});
const employment = z.strictObject({
  company: z.string().trim().min(2).max(160),
  title: z.string().trim().min(2).max(120),
  city: text(120).default(''),
  country: text(120).default(''),
  startDate: month,
  endDate: optionalMonth,
  current: z.boolean().default(false),
  description: text(1000).default(''),
}).superRefine((item, context) => {
  if (item.current && item.endDate) context.addIssue({ code: 'custom', path: ['endDate'], message: 'Công việc hiện tại không có ngày kết thúc.' });
  if (!item.current && !item.endDate) context.addIssue({ code: 'custom', path: ['endDate'], message: 'Hãy chọn tháng kết thúc.' });
  if (item.endDate && item.endDate < item.startDate) context.addIssue({ code: 'custom', path: ['endDate'], message: 'Tháng kết thúc phải từ tháng bắt đầu trở đi.' });
});
const experience = z.strictObject({
  title: z.string().trim().min(2).max(160),
  organization: text(160).default(''),
  startDate: optionalMonth,
  endDate: optionalMonth,
  description: z.string().trim().min(2).max(1000),
}).superRefine((item, context) => {
  if (item.endDate && (!item.startDate || item.endDate < item.startDate)) context.addIssue({ code: 'custom', path: ['endDate'], message: 'Hãy chọn thời gian bắt đầu và kết thúc hợp lệ.' });
});
const languages = z.array(language).max(10).refine((items) => {
  const keys = items.map((item) => item.name.normalize('NFKC').replace(/\s+/g, ' ').toLocaleLowerCase('vi'));
  return new Set(keys).size === keys.length;
}, 'Mỗi ngôn ngữ chỉ được thêm một lần.');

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
  languages,
  certifications: z.array(certification).max(20),
  employmentHistory: z.array(employment).max(20),
  experiences: z.array(experience).max(20),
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
  languages: studentFields.languages.default([]),
  certifications: studentFields.certifications.default([]),
  employmentHistory: studentFields.employmentHistory.default([]),
  experiences: studentFields.experiences.default([]),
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
