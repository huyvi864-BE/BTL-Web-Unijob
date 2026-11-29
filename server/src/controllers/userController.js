import User, { toPublicUser } from "../models/User.js";
import StudentProfile, {
  toPublicStudentProfile,
} from "../models/StudentProfile.js";
import { HttpError } from "../middlewares/errorMiddleware.js";
import { parseBody } from "../validators/authValidator.js";
import {
  accountSchema,
  companyProfileSchema,
  studentProfileSchema,
  studentProfilePatchSchema,
  companyProfilePatchSchema,
} from "../validators/profileValidator.js";

export function getMe(req, res) {
  res.json({
    user: req.user,
  });
}

export async function updateMe(req, res) {
  const details = parseBody(accountSchema, req.body);
  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      $set: details,
    },
    { new: true, runValidators: true },
  );

  if (!user)
    throw new HttpError(404, "NOT_FOUND", "Tài khoản không còn tồn tại.");
  res.json({ user: toPublicUser(user) });
}

export async function getStudentProfile(req, res) {
  const profile = await StudentProfile.findOne({ user: req.user.id });
  res.json({ profile: profile ? toPublicStudentProfile(profile) : null });
}

export async function saveStudentProfile(req, res) {
  const details = parseBody(studentProfileSchema, req.body);
  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user.id },
    {
      $set: details,
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );

  res.json({ profile: toPublicStudentProfile(profile) });
}

export async function deleteStudentProfile(req, res) {
  await StudentProfile.deleteOne({ user: req.user.id });
  res.status(204).end();
}

export async function patchStudentProfile(req, res) {
  const details = parseBody(studentProfilePatchSchema, req.body);
  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user.id },
    {
      $set: details,
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );

  res.json({ profile: toPublicStudentProfile(profile) });
}

export async function getCompanyProfile(req, res) {
  const user = await User.findById(req.user.id).select("companyProfile");
  if (!user)
    throw new HttpError(404, "NOT_FOUND", "Tài khoản không còn tồn tại.");
  res.json({ profile: user.companyProfile || null });
}

export async function saveCompanyProfile(req, res) {
  const profile = parseBody(companyProfileSchema, req.body);
  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      $set: { companyProfile: profile },
    },
    { new: true, runValidators: true },
  );

  if (!user)
    throw new HttpError(404, "NOT_FOUND", "Tài khoản không còn tồn tại.");
  res.json({ profile: user.companyProfile });
}

export async function deleteCompanyProfile(req, res) {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      $unset: { companyProfile: 1 },
    },
    { new: true, runValidators: true },
  );

  if (!user)
    throw new HttpError(404, "NOT_FOUND", "Tài khoản không còn tồn tại.");
  res.status(204).end();
}

export async function patchCompanyProfile(req, res) {
  const details = parseBody(companyProfilePatchSchema, req.body);
  const changes = Object.fromEntries(
    Object.entries(details).map(([key, value]) => [
      "companyProfile." + key,
      value,
    ]),
  );
  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      $set: changes,
    },
    { new: true, runValidators: true },
  );

  if (!user)
    throw new HttpError(404, "NOT_FOUND", "Tài khoản không còn tồn tại.");
  res.json({ profile: user.companyProfile });
}
