import { Schema, model } from 'mongoose';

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
    bio: profile.bio,
    portfolioUrl: profile.portfolioUrl,
    updatedAt: profile.updatedAt,
  };
}

export default model('StudentProfile', studentProfileSchema);
