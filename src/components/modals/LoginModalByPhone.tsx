"use client";

import React, { useState, useEffect } from "react";
import { formatScienceIdUz, validateScienceIdUz } from "@/utils/scienceIdMask";
import {
  useCheckPhoneNumberMutation,
  useSendOtpMutation,
  useAuthPhoneLoginMutation,
  getLoginErrorMessage,
} from "@/lib/api/hooks";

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
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [scienceId, setScienceId] = useState("");
  const [fullName, setFullName] = useState("");
  const [code, setCode] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [apiError, setApiError] = useState("");
  const [codeExpiresIn, setCodeExpiresIn] = useState(0);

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
      setApiError("Telefon raqamini to'liq kiriting");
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
                  setApiError("SMS yuborishda xatolik yuz berdi");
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
      setApiError(scienceIdValidation.message || "Science ID noto'g'ri");
      return;
    }
    if (trimmedName.split(/\s+/).filter(Boolean).length < 3) {
      setApiError("Familiya, ism va otasining ismini kiriting (kamida 3 ta so'z)");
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
            setApiError("SMS yuborishda xatolik yuz berdi");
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
      setApiError("Kod 6 ta raqamdan iborat bo'lishi kerak");
      return;
    }
    if (!sessionId) {
      setApiError("Sessiya topilmadi. Qaytadan urinib ko'ring.");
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
          setApiError("Kirishda xatolik yuz berdi");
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
            setApiError("SMS yuborishda xatolik yuz berdi");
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

  if (!open) return null;

  const isPhoneValid = phone.replace(/\D/g, "").length >= 9;
  const isCodeValid = code.replace(/\D/g, "").length === 6;
  const scienceIdValidation = validateScienceIdUz(scienceId.trim());
  const isRegisterValid =
    scienceIdValidation.valid && fullName.trim().split(/\s+/).filter(Boolean).length >= 3;
  const isPhoneStepLoading = isCheckPhonePending || isSendOtpPending;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={handleClose} />

      {/* Modal */}
      <div className="relative z-10 mx-4 w-full max-w-[520px] overflow-hidden bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 pt-5 pb-4">
          <h2 className="text-lg font-semibold text-gray-900">{title || "Tizimga kirish"}</h2>
          <button
            onClick={handleClose}
            className="text-xl leading-none font-light text-gray-400 transition-colors hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4 px-6 py-5">
          {/* ── PHONE STEP ─────────────────────────────────────────── */}
          {step === "phone" && (
            <>
              <p className="text-sm text-gray-600">
                Iltimos{" "}
                <a
                  href="https://id.ilmiy.uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 underline hover:text-blue-700"
                >
                  id.ilmiy.uz
                </a>{" "}
                dagi raqamingizni kiriting.
              </p>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Telefon raqami <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center overflow-hidden rounded-lg border border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500">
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
                Iltimos{" "}
                <a
                  href="https://id.ilmiy.uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 underline hover:text-blue-700"
                >
                  id.ilmiy.uz
                </a>{" "}
                dagi Science ID va to&apos;liq ismingizni kiriting. So&apos;ng SMS orqali kod
                yuboriladi.
              </p>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Science ID <span className="text-red-500">*</span>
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
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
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
                    setFullName(e.target.value.toUpperCase());
                    if (apiError) setApiError("");
                  }}
                  placeholder="FAMILIYA ISM OTASINING ISMI"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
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
                <span className="font-medium text-gray-800">+998 {phone}</span> raqamiga SMS orqali
                yuborilgan 6 xonali kodni kiriting.
              </p>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Kod <span className="text-red-500">*</span>
                </label>
                <input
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
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-center font-mono text-sm tracking-[0.4em] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  onKeyDown={(e) => e.key === "Enter" && isCodeValid && handleOtpSubmit()}
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                {codeExpiresIn > 0 ? (
                  <span className="text-gray-500">
                    Kod amal qilish muddati:{" "}
                    <span className="font-medium text-gray-800">
                      {formatCountdown(codeExpiresIn)}
                    </span>
                  </span>
                ) : (
                  <span className="text-gray-400">Kod muddati tugadi</span>
                )}
                <button
                  onClick={handleResendCode}
                  disabled={codeExpiresIn > 0 || isSendOtpPending}
                  className="font-medium text-blue-600 transition-colors hover:text-blue-700 disabled:cursor-not-allowed disabled:text-gray-400"
                >
                  {isSendOtpPending ? "Yuborilmoqda..." : "Qayta yuborish"}
                </button>
              </div>
            </>
          )}

          {/* ── Error ──────────────────────────────────────────────── */}
          {apiError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-500">{apiError}</p>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 pb-5">
          <button
            onClick={handleClose}
            className="px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-800"
          >
            Bekor qilish
          </button>

          {step === "phone" && (
            <button
              onClick={handlePhoneSubmit}
              disabled={!isPhoneValid || isPhoneStepLoading}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPhoneStepLoading && (
                <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              )}
              Davom etish
            </button>
          )}

          {step === "register" && (
            <>
              <button
                onClick={() => {
                  setStep("phone");
                  setApiError("");
                }}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
              >
                Orqaga
              </button>
              <button
                onClick={handleRegisterSubmit}
                disabled={!isRegisterValid || isSendOtpPending}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSendOtpPending && (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                )}
                SMS yuborish
              </button>
            </>
          )}

          {step === "otp" && (
            <button
              onClick={handleOtpSubmit}
              disabled={!isCodeValid || isLoginPending}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoginPending && (
                <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              )}
              {isRegistered ? "Kirish" : "Ro'yxatdan o'tish"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModalByPhone;
