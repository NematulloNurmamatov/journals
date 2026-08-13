"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import { formatScienceIdUz, validateScienceIdUz } from "@/utils/scienceIdMask";
import { formatFullNameInput } from "@/utils/formatters";
import {
  useCheckPhoneNumberMutation,
  useSendOtpMutation,
  useAuthPhoneLoginMutation,
  getLoginErrorMessage,
} from "@/lib/api/hooks";
import { Modal } from "antd";
import { GradientButton } from "@/components/ui";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const CODE_EXPIRE_SECONDS = 120;

const formatPhoneNumber = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 9);
  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)} ${digits.slice(2)}`;
  if (digits.length <= 7) return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
};

// formatScienceId — formatScienceIdUz bilan almashtirildi (e-slib.uz format)

const formatCountdown = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const getPhoneForApi = (phone: string): string => {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("998") ? digits : `998${digits}`;
};

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = "phone" | "register" | "otp";

interface LoginModalByPhoneProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

const LoginModalByPhone: React.FC<LoginModalByPhoneProps> = ({ open, onClose, title }) => {
  const { t } = useTranslation();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [scienceId, setScienceId] = useState("");
  const [fullName, setFullName] = useState("");
  const [code, setCode] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [apiError, setApiError] = useState("");
  const [codeExpiresIn, setCodeExpiresIn] = useState(0);

  const codeInputRef = useRef<HTMLInputElement>(null);

  const { mutate: checkPhone, isPending: isCheckPhonePending } = useCheckPhoneNumberMutation();
  const { mutate: sendOtp, isPending: isSendOtpPending } = useSendOtpMutation();
  const { mutate: login, isPending: isLoginPending } = useAuthPhoneLoginMutation();

  // ── OTP countdown ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (step !== "otp") return;
    const timer = setInterval(() => {
      setCodeExpiresIn((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [step]);

  // ── Auto-focus OTP input ───────────────────────────────────────────────────
  useEffect(() => {
    if (step === "otp") {
      const t = setTimeout(() => codeInputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [step]);

  // ── Reset on close ─────────────────────────────────────────────────────────
  const resetState = () => {
    setStep("phone");
    setPhone("");
    setScienceId("");
    setFullName("");
    setCode("");
    setSessionId("");
    setIsRegistered(false);
    setApiError("");
    setCodeExpiresIn(0);
  };

  useEffect(() => {
    if (!open) resetState();
  }, [open]);

  const handleClose = () => {
    resetState();
    onClose();
  };

  // ── Step: phone ────────────────────────────────────────────────────────────
  const handlePhoneSubmit = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setApiError(t("auth.phoneIncomplete"));
      return;
    }
    setApiError("");
    const phoneForApi = getPhoneForApi(phone);

    checkPhone(phoneForApi, {
      onSuccess: (result) => {
        setIsRegistered(result.isRegistered);
        if (result.isRegistered) {
          sendOtp(
            { phone: phoneForApi },
            {
              onSuccess: (otpResult) => {
                const sid = otpResult?.data?.session_id;
                if (!sid) {
                  setApiError(t("auth.smsSendError"));
                  return;
                }
                setSessionId(sid);
                setCode("");
                setCodeExpiresIn(CODE_EXPIRE_SECONDS);
                setStep("otp");
              },
              onError: (err) => setApiError(getLoginErrorMessage(err)),
            },
          );
        } else {
          setStep("register");
        }
      },
      onError: (err) => setApiError(getLoginErrorMessage(err)),
    });
  };

  // ── Step: register ─────────────────────────────────────────────────────────
  const handleRegisterSubmit = () => {
    const trimmedId = scienceId.trim();
    const trimmedName = fullName.trim();
    const scienceIdValidation = validateScienceIdUz(trimmedId);
    if (!scienceIdValidation.valid) {
      setApiError(scienceIdValidation.message || t("auth.scienceIdInvalid"));
      return;
    }
    if (trimmedName.split(/\s+/).filter(Boolean).length < 3) {
      setApiError(t("auth.fullNameRequired"));
      return;
    }
    setApiError("");
    const phoneForApi = getPhoneForApi(phone);

    sendOtp(
      { phone: phoneForApi },
      {
        onSuccess: (otpResult) => {
          const sid = otpResult?.data?.session_id;
          if (!sid) {
            setApiError(t("auth.smsSendError"));
            return;
          }
          setSessionId(sid);
          setCode("");
          setCodeExpiresIn(CODE_EXPIRE_SECONDS);
          setStep("otp");
        },
        onError: (err) => setApiError(getLoginErrorMessage(err)),
      },
    );
  };

  // ── Step: otp ──────────────────────────────────────────────────────────────
  const handleOtpSubmit = () => {
    const digitsOnly = code.replace(/\D/g, "");
    if (digitsOnly.length !== 6) {
      setApiError(t("auth.codeLength"));
      return;
    }
    if (!sessionId) {
      setApiError(t("auth.sessionNotFound"));
      return;
    }
    setApiError("");

    const loginPayload = isRegistered
      ? { code: digitsOnly, session_id: sessionId }
      : {
          code: digitsOnly,
          session_id: sessionId,
          full_name: fullName.trim().toUpperCase(),
          science_id: scienceId.trim(),
        };

    login(loginPayload, {
      onSuccess: (data) => {
        if (data?.data?.access_token) {
          handleClose();
        } else {
          setApiError(t("auth.signInError"));
        }
      },
      onError: (err) => setApiError(getLoginErrorMessage(err)),
    });
  };

  const handleResendCode = () => {
    if (codeExpiresIn > 0) return;
    setApiError("");
    sendOtp(
      { phone: getPhoneForApi(phone) },
      {
        onSuccess: (otpResult) => {
          const sid = otpResult?.data?.session_id;
          if (!sid) {
            setApiError(t("auth.smsSendError"));
            return;
          }
          setSessionId(sid);
          setCode("");
          setCodeExpiresIn(CODE_EXPIRE_SECONDS);
        },
        onError: (err) => setApiError(getLoginErrorMessage(err)),
      },
    );
  };

  const isPhoneStepLoading = isCheckPhonePending || isSendOtpPending;

  const isPhoneValid = phone.replace(/\D/g, "").length >= 9;
  const isCodeValid = code.replace(/\D/g, "").length === 6;
  const scienceIdValidation = validateScienceIdUz(scienceId.trim());
  const isRegisterValid =
    scienceIdValidation.valid && fullName.trim().split(/\s+/).filter(Boolean).length >= 3;

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      width={520}
      title={title || t("auth.signInTitle")}
      centered
      zIndex={2000}
      styles={{
        header: {
          padding: "12px 24px 10px",
          borderBottom: "1px solid #f3f4f6",
          marginBottom: 0,
          borderRadius: "0px",
        },
        body: { padding: 0 },
      }}
      closeIcon={<span className="text-xl font-light text-gray-400 hover:text-gray-600">✕</span>}
    >
      <div className="space-y-4 px-6 py-5">
        {/* ── PHONE STEP ─────────────────────────────────────────── */}
        {step === "phone" && (
          <>
            <p className="text-sm text-gray-600">
              {t("auth.phoneIntroBefore")}{" "}
              <a
                href="https://id.ilmiy.uz"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline hover:text-blue-700"
              >
                id.ilmiy.uz
              </a>{" "}
              {t("auth.phoneIntroAfter")}
            </p>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t("auth.phoneLabel")} <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center overflow-hidden border border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500">
                <span className="border-r border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-600 select-none">
                  +998
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhoneNumber(e.target.value));
                    if (apiError) setApiError("");
                  }}
                  placeholder=""
                  className="flex-1 bg-white px-3 py-2.5 text-sm outline-none"
                  maxLength={12}
                  onKeyDown={(e) => e.key === "Enter" && isPhoneValid && handlePhoneSubmit()}
                />
              </div>
            </div>
          </>
        )}

        {/* ── REGISTER STEP ──────────────────────────────────────── */}
        {step === "register" && (
          <>
            <p className="text-sm text-gray-600">
              {t("auth.phoneIntroBefore")}{" "}
              <a
                href="https://id.ilmiy.uz"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline hover:text-blue-700"
              >
                id.ilmiy.uz
              </a>{" "}
              {t("auth.registerIntroAfter")}
            </p>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t("auth.scienceIdLabel")} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={scienceId}
                onChange={(e) => {
                  setScienceId(formatScienceIdUz(e.target.value));
                  if (apiError) setApiError("");
                }}
                placeholder="BTN-0124-5678"
                maxLength={14}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                To&apos;liq ism <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(formatFullNameInput(e.target.value));
                  if (apiError) setApiError("");
                }}
                placeholder={t("auth.fullNamePlaceholder")}
                className="w-full border border-gray-300 px-3 py-2.5 text-sm uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <p className="mt-1 text-xs text-gray-400">
                Kamida 3 ta so&apos;z (familiya, ism, sharif)
              </p>
            </div>
          </>
        )}

        {/* ── OTP STEP ───────────────────────────────────────────── */}
        {step === "otp" && (
          <>
            <p className="text-sm text-gray-600">
              <span className="font-medium text-gray-800">+998 {phone}</span>{" "}
              {t("auth.otpIntroAfter")}
            </p>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                {t("auth.codeLabel")} <span className="text-red-500">*</span>
              </label>
              <input
                ref={codeInputRef}
                type="text"
                inputMode="numeric"
                value={code}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setCode(val);
                  if (apiError) setApiError("");
                }}
                placeholder="123456"
                maxLength={6}
                className="w-full border border-gray-300 px-3 py-2.5 text-center font-mono text-sm tracking-[0.4em] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                onKeyDown={(e) => e.key === "Enter" && isCodeValid && handleOtpSubmit()}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              {codeExpiresIn > 0 ? (
                <span className="text-gray-500">
                  {t("auth.codeExpiresIn")}{" "}
                  <span className="font-medium text-gray-800">
                    {formatCountdown(codeExpiresIn)}
                  </span>
                </span>
              ) : (
                <span className="text-gray-400">{t("auth.codeExpired")}</span>
              )}
              <button
                onClick={handleResendCode}
                disabled={codeExpiresIn > 0 || isSendOtpPending}
                className="font-medium text-blue-600 transition-colors hover:text-blue-700 disabled:cursor-not-allowed disabled:text-gray-400"
              >
                {isSendOtpPending ? t("auth.sending") : t("auth.resend")}
              </button>
            </div>
          </>
        )}

        {/* ── Error ──────────────────────────────────────────────── */}
        {apiError && <p className="bg-red-50 px-3 py-2 text-sm text-red-500">{apiError}</p>}
      </div>

      <div className="flex justify-end gap-3 px-6 pb-5">
        <GradientButton
          variant="ghost"
          onClick={handleClose}
          className="px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-800"
        >
          {t("common.cancel")}
        </GradientButton>

        {step === "phone" && (
          <GradientButton
            onClick={handlePhoneSubmit}
            disabled={!isPhoneValid}
            isLoading={isPhoneStepLoading}
            className="px-5 py-2.5"
          >
            {t("auth.continue")}
          </GradientButton>
        )}

        {step === "register" && (
          <>
            <GradientButton
              variant="outline"
              onClick={() => {
                setStep("phone");
                setApiError("");
              }}
              className="px-4 py-2.5"
            >
              {t("auth.back")}
            </GradientButton>
            <GradientButton
              onClick={handleRegisterSubmit}
              disabled={!isRegisterValid}
              isLoading={isSendOtpPending}
              className="px-5 py-2.5"
            >
              {t("auth.sendSms")}
            </GradientButton>
          </>
        )}

        {step === "otp" && (
          <GradientButton
            onClick={handleOtpSubmit}
            disabled={!isCodeValid}
            isLoading={isLoginPending}
            className="px-5 py-2.5"
          >
            {isRegistered ? t("auth.signIn") : t("auth.register")}
          </GradientButton>
        )}
      </div>
    </Modal>
  );
};

export default LoginModalByPhone;
