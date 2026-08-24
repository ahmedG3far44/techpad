import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import SEO from "../components/SEO";
import OtpInput from "../components/OtpInput";
import PhoneInput from "../components/PhoneInput";
import {
  getUserProfile,
  sendEmailOtp,
  sendPhoneOtp,
  verifyEmailOtp,
  verifyPhoneOtp,
} from "../utils/handlers";
import useAuth from "../context/auth/AuthContext";
import { IAddress, emptyAddress } from "../utils/types";
import {
  LuMail,
  LuPhone,
  LuMapPin,
  LuShieldCheck,
  LuCircleCheck,
} from "react-icons/lu";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const labelOptions: IAddress["label"][] = ["Home", "Office", "Other"];

type StepId = "email" | "phone" | "address";

function OtpStep({
  title,
  description,
  otpSent,
  countdown,
  onSend,
  onVerify,
  sending,
  verifying,
  error,
}: {
  title: string;
  description: string;
  otpSent: boolean;
  countdown: number;
  onSend: () => void;
  onVerify: (code: string) => void;
  sending: boolean;
  verifying: boolean;
  error: string;
}) {
  const [otp, setOtp] = useState("");

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-surface-900">{title}</h3>
        <p className="text-sm text-surface-500 mt-1">{description}</p>
      </div>

      {!otpSent ? (
        <button
          type="button"
          onClick={onSend}
          disabled={sending}
          className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sending ? "Sending code..." : "Send verification code"}
        </button>
      ) : (
        <div className="space-y-4">
          <OtpInput value={otp} onChange={setOtp} disabled={verifying} />
          <button
            type="button"
            onClick={() => onVerify(otp)}
            disabled={verifying || otp.length !== 6}
            className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {verifying ? "Verifying..." : "Verify code"}
          </button>
          <button
            type="button"
            onClick={onSend}
            disabled={sending || countdown > 0}
            className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors disabled:text-surface-400 disabled:cursor-not-allowed"
          >
            {countdown > 0
              ? `Resend code in ${countdown}s`
              : "Resend code"}
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600 font-medium text-center">
          {error}
        </p>
      )}
    </div>
  );
}

function AddressStep({
  userPhone,
  onSubmit,
  submitting,
}: {
  userPhone: string;
  onSubmit: (address: IAddress) => void;
  submitting: boolean;
}) {
  const [address, setAddress] = useState<IAddress>({
    ...emptyAddress(),
    isDefault: true,
    phone: userPhone,
  });

  const update = (field: keyof IAddress, value: string | boolean) =>
    setAddress({ ...address, [field]: value });

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-surface-900">
          Add your delivery address
        </h3>
        <p className="text-sm text-surface-500 mt-1">
          An address is required before placing your first order.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {([
          ["Label", "label", "select"],
          ["Country", "country", "text"],
          ["State / City", "state", "text"],
          ["Area / District", "area", "text"],
        ] as const).map(([label, field]) => (
          <div key={field}>
            <label className="block text-xs font-medium text-surface-500 mb-1">
              {label}
            </label>
            {field === "label" ? (
              <select
                value={address.label}
                onChange={(e) => update(field, e.target.value)}
                className="w-full px-2.5 py-2 border border-surface-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white text-surface-900"
              >
                {labelOptions.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={address[field] as string}
                onChange={(e) => update(field, e.target.value)}
                placeholder={field === "state" ? "e.g. Cairo" : field === "area" ? "e.g. Maadi" : ""}
                className="w-full px-2.5 py-2 border border-surface-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-surface-900 placeholder-surface-400"
              />
            )}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {([
          ["Street Name", "street"],
          ["Building", "building"],
          ["Floor", "floor"],
          ["Apartment", "apartment"],
        ] as const).map(([label, field]) => (
          <div key={field}>
            <label className="block text-xs font-medium text-surface-500 mb-1">
              {label}
            </label>
            <input
              type="text"
              value={address[field] as string}
              onChange={(e) => update(field, e.target.value)}
              className="w-full px-2.5 py-2 border border-surface-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-surface-900 placeholder-surface-400"
            />
          </div>
        ))}
      </div>
      <div>
        <label className="block text-xs font-medium text-surface-500 mb-1">
          Phone (verified)
        </label>
        <input
          type="tel"
          value={address.phone || ""}
          disabled
          className="w-full px-2.5 py-2 border border-surface-300 rounded-lg text-sm bg-surface-50 text-surface-500 cursor-not-allowed"
        />
        <p className="text-xs text-surface-400 mt-1">
          Your verified phone number is used for delivery contact.
        </p>
      </div>

      <button
        type="button"
        onClick={() => onSubmit(address)}
        disabled={submitting || !address.street.trim() || !address.state.trim()}
        className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? "Saving address..." : "Save address & continue"}
      </button>
    </div>
  );
}

function OnboardingPage() {
  const { user, token, updateUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = useMemo(
    () => searchParams.get("redirect") || "/",
    [searchParams]
  );

  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [submittingAddress, setSubmittingAddress] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    if (!token) {
      setIsLoadingStatus(false);
      return;
    }

    let cancelled = false;
    const refreshVerificationStatus = async () => {
      try {
        const currentUser = await getUserProfile({ token });
        if (!cancelled) updateUser(currentUser);
      } catch (requestError) {
        console.error("Failed to refresh verification status:", requestError);
      } finally {
        if (!cancelled) setIsLoadingStatus(false);
      }
    };

    void refreshVerificationStatus();
    return () => {
      cancelled = true;
    };
  }, [token, updateUser]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const reverify = searchParams.get("reverify") === "1";
  const isCheckoutSetup = searchParams.get("checkout") === "1";
  const needsEmail = !user?.emailVerified && !reverify;
  const needsPhone = reverify || (isCheckoutSetup && !user?.phoneVerified);
  const needsAddress = isCheckoutSetup && !(user?.addresses?.length ?? 0);

  const steps: StepId[] = [];
  if (needsEmail) steps.push("email");
  if (needsPhone) steps.push("phone");
  if (needsAddress) steps.push("address");

  if (isLoadingStatus) {
    return <div className="min-h-screen bg-surface-50" aria-busy="true" />;
  }

  if (steps.length === 0) {
    return <Navigate to={redirectTo} replace />;
  }

  const remainingSteps = steps.length - 1;

  const startCountdown = () => setCountdown(60);

  const handleSendEmailOtp = async () => {
    if (user?.emailVerified) return;
    setError("");
    setSending(true);
    try {
      await sendEmailOtp({ token: token! });
      setEmailOtpSent(true);
      startCountdown();
      toast.success("Verification code sent to your email");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send code");
    } finally {
      setSending(false);
    }
  };

  const handleVerifyEmailOtp = async (otp: string) => {
    setError("");
    setVerifying(true);
    try {
      const data = await verifyEmailOtp({ token: token!, otp });
      updateUser(data.user, data.token);
      toast.success("Email verified!");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid verification code");
    } finally {
      setVerifying(false);
    }
  };

  const handleSendPhoneOtp = async () => {
    if (user?.phoneVerified) return;
    setError("");
    setSending(true);
    try {
      await sendPhoneOtp({ token: token!, phone: user?.phone || "" });
      setPhoneOtpSent(true);
      startCountdown();
      toast.success("Verification code sent to your phone");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send code");
    } finally {
      setSending(false);
    }
  };

  const handleVerifyPhoneOtp = async (otp: string) => {
    setError("");
    setVerifying(true);
    try {
      const data = await verifyPhoneOtp({ token: token!, otp });
      updateUser(data.user, data.token);
      toast.success("Phone verified!");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid verification code");
    } finally {
      setVerifying(false);
    }
  };

  const handleSaveAddress = async (address: IAddress) => {
    setError("");
    setSubmittingAddress(true);
    try {
      const res = await fetch(`${BASE_URL}/user/address`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(address),
      });
      if (!res.ok) throw new Error("Failed to save address");
      const addresses = await res.json();
      updateUser({ ...user!, addresses });
      toast.success("Address saved!");
      navigate(redirectTo, { replace: true });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save address");
    } finally {
      setSubmittingAddress(false);
    }
  };

  const stepMeta: Record<
  StepId,
  { icon: ComponentType<{ className?: string }>; title: string }
> = {
    email: { icon: LuMail, title: "Email Verification" },
    phone: { icon: LuPhone, title: "Phone Verification" },
    address: { icon: LuMapPin, title: "Delivery Address" },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-primary-50 to-primary-100 flex items-center justify-center p-4 relative overflow-hidden">
      <SEO
        title="Complete Your Account"
        description="Verify your email and phone number to complete your TechPad account."
      />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 relative z-10 p-8">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl mb-4">
            <LuShieldCheck className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-surface-900">
            Complete your account
          </h1>
          <p className="text-surface-500 text-sm mt-1">
            {isCheckoutSetup
              ? "Verify your contact details and save an address to place your order."
              : "Verify your email to complete your account. Phone verification is only needed at checkout."}
          </p>
        </div>

        {steps.map((step, index) => {
          const meta = stepMeta[step];
          const isActive = index === 0;
          return (
            <div
              key={step}
              className={`mb-4 rounded-xl border p-4 transition-all ${
                isActive
                  ? "border-primary-300 bg-primary-50/50"
                  : "border-surface-200 bg-surface-50 opacity-60"
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center">
                  <meta.icon className="w-3.5 h-3.5 text-primary-600" />
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-surface-800">
                    {meta.title}
                  </span>
                </div>
                {!isActive && (
                  <LuCircleCheck className="w-4 h-4 text-emerald-500" />
                )}
              </div>
              {isActive && (
                <>
                  {step === "email" && (
                    <OtpStep
                      title="Verify your email"
                      description={`We sent a code to ${user?.email || "your email"}`}
                      otpSent={emailOtpSent}
                      countdown={countdown}
                      onSend={handleSendEmailOtp}
                      onVerify={handleVerifyEmailOtp}
                      sending={sending}
                      verifying={verifying}
                      error={error}
                    />
                  )}
                  {step === "phone" && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-surface-900">
                          Verify your phone number
                        </h3>
                        <p className="text-sm text-surface-500 mt-1">
                          Enter your Egyptian mobile number to receive a
                          verification code by SMS.
                        </p>
                      </div>
                      <PhoneInput
                        value={user?.phone || ""}
                        onChange={(phone) => updateUser({ ...user!, phone })}
                        required
                      />
                      {!phoneOtpSent ? (
                        <button
                          type="button"
                          onClick={handleSendPhoneOtp}
                          disabled={sending || !user?.phone}
                          className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {sending ? "Sending code..." : "Send verification code"}
                        </button>
                      ) : (
                        <div className="space-y-4">
                          <OtpInput
                            value=""
                            onChange={() => {}}
                            onComplete={handleVerifyPhoneOtp}
                            disabled={verifying}
                          />
                          {verifying && (
                            <p className="text-sm text-surface-500 text-center">
                              Verifying...
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={handleSendPhoneOtp}
                            disabled={sending || countdown > 0}
                            className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors disabled:text-surface-400 disabled:cursor-not-allowed"
                          >
                            {countdown > 0
                              ? `Resend code in ${countdown}s`
                              : "Resend code"}
                          </button>
                        </div>
                      )}
                      {error && (
                        <p
                          role="alert"
                          className="text-sm text-red-600 font-medium text-center"
                        >
                          {error}
                        </p>
                      )}
                    </div>
                  )}
                  {step === "address" && (
                    <AddressStep
                      userPhone={user?.phone || ""}
                      onSubmit={handleSaveAddress}
                      submitting={submittingAddress}
                    />
                  )}
                </>
              )}
            </div>
          );
        })}

        {remainingSteps > 0 && (
          <p className="text-xs text-surface-400 text-center">
            {remainingSteps} more step{remainingSteps > 1 ? "s" : ""} after
            this one
          </p>
        )}
      </div>
    </div>
  );
}

export default OnboardingPage;
