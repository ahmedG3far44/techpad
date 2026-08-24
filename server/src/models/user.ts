import mongoose, { Schema, Document } from "mongoose";
import { IAddress } from "../utils/types";

enum UserStatus {
  ACTIVE = "active",
  BLOCKED = "blocked",
}

export enum UserProvider {
  LOCAL = "local",
  GOOGLE = "google",
}

export interface IOtp {
  code: string;
  expiresAt: Date;
  attempts: number;
}

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  profileImage: string;
  isAdmin: boolean;
  status: UserStatus;
  addresses: IAddress[];
  provider: UserProvider;
  providerId?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  emailOtp?: IOtp;
  phoneOtp?: IOtp;
}

const addressSchema = new Schema<IAddress>(
  {
    label: {
      type: String,
      enum: ["Home", "Office", "Other"],
      default: "Home",
    },
    isDefault: { type: Boolean, default: false },
    street: { type: String, default: "" },
    building: { type: String, default: "" },
    floor: { type: String, default: "" },
    apartment: { type: String, default: "" },
    area: { type: String, default: "" },
    state: { type: String, default: "" },
    country: { type: String, default: "Egypt" },
    phone: { type: String, default: "" },
  },
  { _id: false }
);

const otpSchema = new Schema<IOtp>(
  {
    code: { type: String },
    expiresAt: { type: Date },
    attempts: { type: Number, default: 0 },
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    profileImage: {
      type: String,
      default: "",
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: Object.values(UserStatus),
      required: true,
      default: UserStatus.ACTIVE,
    },
    addresses: {
      type: [addressSchema],
      default: [],
    },
    provider: {
      type: String,
      enum: Object.values(UserProvider),
      required: true,
      default: UserProvider.LOCAL,
    },
    providerId: {
      type: String,
      default: undefined,
      sparse: true,
      unique: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    phoneVerified: {
      type: Boolean,
      default: false,
    },
    emailOtp: {
      type: otpSchema,
      select: false,
    },
    phoneOtp: {
      type: otpSchema,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

const userModel = mongoose.model<IUser>("User", userSchema);

export default userModel;