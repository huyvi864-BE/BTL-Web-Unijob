import { Schema, model } from "mongoose";
import {
  AVATAR_MAX_LENGTH,
  isValidAvatar,
} from "../validators/avatarValidator.js";

const companySchema = new Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    address: {
      type: String,
      trim: true,
      maxlength: 240,
      default: "",
    },
    industry: { type: String, trim: true, maxlength: 120, default: "" },
    website: { type: String, trim: true, maxlength: 500, default: "" },
    size: {
      type: String,
      enum: ["", "1-10", "11-50", "51-200", "201-500", "500+"],
      default: "",
    },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      required: true,
      enum: ["student", "employer"],
    },
    phone: { type: String, trim: true, maxlength: 25, default: "" },
    avatarUrl: {
      type: String,
      default: "",
      maxlength: AVATAR_MAX_LENGTH,
      validate: (value) => value === "" || isValidAvatar(value),
    },
    companyProfile: {
      type: companySchema,
      default: undefined,
    },
  },
  {
    timestamps: true,
    collection: "users",
  },
);

export function toPublicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone || "",
    avatarUrl: user.avatarUrl || "",
  };
}

export default model("User", userSchema);
