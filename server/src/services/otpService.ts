import crypto from "crypto";
import { IOtp } from "../models/user";

export const OTP_TTL_MS = 10 * 60 * 1000;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_RESEND_COOLDOWN_MS = 60 * 1000;

export const generateOtp = (): string => {
  return crypto.randomInt(100000, 1000000).toString();
};

const hashOtp = (code: string): string => {
  return crypto.createHash("sha256").update(code).digest("hex");
};

export const buildOtpRecord = (code: string, now: number = Date.now()): IOtp => {
  return {
    code: hashOtp(code),
    expiresAt: new Date(now + OTP_TTL_MS),
    attempts: 0,
  };
};

export type OtpCooldownResult =
  | { allowed: true }
  | { allowed: false; retryAfterSec: number };

export const canRequestNewOtp = (
  otp?: IOtp
): OtpCooldownResult => {
  if (!otp || !otp.expiresAt) return { allowed: true };
  const lastRequestAt = otp.expiresAt.getTime() - OTP_TTL_MS;
  const remaining = OTP_RESEND_COOLDOWN_MS - (Date.now() - lastRequestAt);
  if (remaining > 0) {
    return { allowed: false, retryAfterSec: Math.ceil(remaining / 1000) };
  }
  return { allowed: true };
};

export type OtpVerifyResult =
  | { valid: true }
  | { valid: false; reason: "not-requested" | "expired" | "too-many-attempts" | "wrong" };

export const checkOtp = (
  stored: IOtp | undefined,
  submittedCode: string
): OtpVerifyResult => {
  if (!stored?.code || !stored.expiresAt) {
    return { valid: false, reason: "not-requested" };
  }
  if (stored.expiresAt.getTime() < Date.now()) {
    return { valid: false, reason: "expired" };
  }
  if (stored.attempts >= OTP_MAX_ATTEMPTS) {
    return { valid: false, reason: "too-many-attempts" };
  }
  if (stored.code === hashOtp(submittedCode)) {
    return { valid: true };
  }
  return { valid: false, reason: "wrong" };
};

export const normalizeEgyptianPhone = (phone: string): string => {
  let normalized = phone.replace(/[^\d+]/g, "");
  if (normalized.startsWith("+20")) normalized = normalized.slice(3);
  else if (normalized.startsWith("0020")) normalized = normalized.slice(4);
  else if (normalized.startsWith("0")) normalized = normalized.slice(1);
  if (!normalized.startsWith("20")) normalized = `20${normalized}`;
  return normalized;
};