import { normalizeEgyptianPhone } from "./otpService";

const SMSMISR_API_URL = "https://smsmisr.com/api/webapi/";

export const isSmsConfigured = (): boolean => {
  return Boolean(
    process.env.SMSMISR_USERNAME &&
      process.env.SMSMISR_PASSWORD &&
      process.env.SMSMISR_SENDER
  );
};

const getSmsParams = (mobile: string, message: string) => {
  const params = new URLSearchParams();
  params.append("username", process.env.SMSMISR_USERNAME as string);
  params.append("password", process.env.SMSMISR_PASSWORD as string);
  params.append("sender", process.env.SMSMISR_SENDER as string);
  params.append("mobile", mobile);
  params.append("message", message);
  params.append("language", "1");
  params.append("DelayUntil", "");
  return params;
};

export const sendOtpSms = async (phone: string, otp: string) => {
  const mobile = normalizeEgyptianPhone(phone);

  if (!isSmsConfigured()) {
    console.log(`[DEV] SMS OTP for ${mobile}: ${otp}`);
    return;
  }

  const response = await fetch(SMSMISR_API_URL, {
    method: "POST",
    body: getSmsParams(mobile, `TechPad verification code: ${otp}`),
  });

  const text = await response.text();
  try {
    const parsed = JSON.parse(text);
    if (parsed?.code !== "1901") {
      throw new Error(`SMSMisr failed: ${text}`);
    }
  } catch (err: any) {
    if (err?.message?.startsWith("SMSMisr")) throw err;
    throw new Error(`SMSMisr unexpected response: ${text}`);
  }
};