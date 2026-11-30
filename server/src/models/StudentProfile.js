import { Schema, model } from 'mongoose';

const monthPattern = /^(19\d{2}|20\d{2}|2100)-(0[1-9]|1[0-2])$/;
const month = { type: String, default: '', validate: (value) => !value || monthPattern.test(value) };
const language = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  proficiency: { type: String, required: true, enum: ['basic', 'conversational', 'fluent', 'native'] },
}, { _id: false });
const certification = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  issuer: { type: String, trim: true, maxlength: 160, default: '' },
  issueDate: month,
  credentialId: { type: String, trim: true, maxlength: 100, default: '' },
  url: { type: String, trim: true, maxlength: 500, default: '' },
}, { _id: false });
const employment = new Schema({
  company: { type: String, required: true, trim: true, maxlength: 160 },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  city: { type: String, trim: true, maxlength: 120, default: '' },
  country: { type: String, trim: true, maxlength: 120, default: '' },
  startDate: { ...month, required: true },
  endDate: month,
  current: { type: Boolean, default: false },
  description: { type: String, trim: true, maxlength: 1000, default: '' },
}, { _id: false });
const experience = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  organization: { type: String, trim: true, maxlength: 160, default: '' },
  startDate: month,
  endDate: month,
  description: { type: String, required: true, trim: true, maxlength: 1000 },
}, { _id: false });
const list = (item, maximum = 20) => ({
  type: [item], default: [], validate: (items) => items.length <= maximum,
});

const studentProfileSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  university: { type: String, trim: true, maxlength: 160, default: '' },
  major: { type: String, trim: true, maxlength: 120, default: '' },
  graduationYear: {
    type: Number, min: 2000, max: 2100, default: null,
    validate: (year) => year === null || Number.isInteger(year),
  },
  location: { type: String, trim: true, maxlength: 120, default: '' },
  skills: {
    type: [{ type: String, trim: true, maxlength: 50 }],
    default: [],
    validate: (skills) => skills.length <= 20,
  },
  languages: list(language, 10),
  certifications: list(certification),
  employmentHistory: list(employment),
  experiences: list(experience),
  bio: { type: String, trim: true, maxlength: 2000, default: '' },
  portfolioUrl: { type: String, trim: true, maxlength: 500, default: '' },
}, {
  timestamps: true,
  collection: 'studentProfiles',
});

export function toPublicStudentProfile(profile) {
  return {
    id: String(profile._id),
    user: String(profile.user),
    university: profile.university,
    major: profile.major,
    graduationYear: profile.graduationYear,
    location: profile.location,
    skills: profile.skills,
    languages: profile.languages ?? [],
    certifications: profile.certifications ?? [],
    employmentHistory: profile.employmentHistory ?? [],
    experiences: profile.experiences ?? [],
    bio: profile.bio,
    portfolioUrl: profile.portfolioUrl,
    updatedAt: profile.updatedAt,
  };
}

export default model('StudentProfile', studentProfileSchema);
