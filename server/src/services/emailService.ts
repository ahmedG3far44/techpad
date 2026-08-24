import { Resend } from "resend";

type EmailDelivery = "console" | "resend";
const RESEND_DEVELOPMENT_SENDER = "onboarding@resend.dev";

const getEmailDelivery = (): EmailDelivery => {
  const configured = process.env.EMAIL_DELIVERY?.toLowerCase();
  if (configured === "console" || configured === "resend") return configured;
  return process.env.RESEND_API_KEY ? "resend" : "console";
};

const getResendClient = (): Resend => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is required when EMAIL_DELIVERY=resend");
  }
  return new Resend(apiKey);
};

const getFromAddress = (): string => {
  if (process.env.RESEND_FROM) return process.env.RESEND_FROM;
  if (process.env.NODE_ENV !== "production") {
    return "TechPad Team <onboarding@resend.dev>";
  }
  throw new Error("RESEND_FROM must be a sender from your verified Resend domain in production");
};

const getRecipient = (to: string, from: string): string => {
  const developmentRecipient = process.env.EMAIL_DEV_RECIPIENT?.trim() ?? to;
  const isDevelopmentSender = from.toLowerCase().includes(RESEND_DEVELOPMENT_SENDER);
  const isDifferentFromRecipient = developmentRecipient !== to;

  if (isDevelopmentSender && isDifferentFromRecipient) {
    return developmentRecipient;
  }

  return to; 
};

const getOtpEmailHtml = (otp: string): string => `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
    <h2 style="color: #1d4ed8; margin: 0 0 16px;">TechPad</h2>
    <p style="color: #334155; font-size: 15px; margin: 0 0 16px;">Use the following verification code to verify your email address:</p>
    <div style="background: #eff6ff; border-radius: 8px; padding: 16px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 8px; color: #1d4ed8;">${otp}</div>
    <p style="color: #64748b; font-size: 13px; margin: 16px 0 0;">This code expires in 10 minutes. If you didn't request it, you can safely ignore this email.</p>
  </div>
`;

export const sendOtpEmail = async (to: string, otp: string): Promise<void> => {
  if (getEmailDelivery() === "console") {
    console.log(`[DEV] Email OTP for ${to}: ${otp}`);
    return;
  }

  const from = getFromAddress();
  const recipient = getRecipient(to, from);
  const { data, error } = await getResendClient().emails.send({
    from,
    to: [recipient],
    subject: "TechPad - Email Verification Code",
    html: getOtpEmailHtml(otp),
    text: `Your TechPad verification code is ${otp}. It expires in 10 minutes.`,
  });

  if (error) {
    throw new Error(`Resend failed to send the verification email: ${error.message}`);
  }

  if (process.env.NODE_ENV !== "production") {
    console.log(`[DEV] Resend queued OTP email (${data?.id ?? "unknown id"}) for ${recipient}`);
  }
};
