import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services";
import type { LoginPhoneBody, LoginPhoneResponse, SendOtpBody, SendOtpResponse } from "@/types";
import { TokenService } from "../client";
import { revokeFcmOnLogout } from "@/lib/api/revokeFcmOnLogout";

/** Telefon raqam ro'yxatdan o'tganligini tekshirish */
export function useCheckPhoneNumberMutation() {
  return useMutation({
    mutationFn: (phone: string) => authService.checkPhoneNumber(phone),
  });
}

/** SMS OTP yuborish */
export function useSendOtpMutation() {
  return useMutation<SendOtpResponse, Error, SendOtpBody>({
    mutationFn: (body) => authService.sendOtp(body),
  });
}

/** Telefon orqali login — token xotiraga, refresh_token httpOnly cookie ga saqlanadi */
export function useAuthPhoneLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation<LoginPhoneResponse, Error, LoginPhoneBody>({
    mutationFn: (body) => authService.loginByPhone(body),
    onSuccess: (data) => {
      const { access_token, refresh_token } = data?.data || {};
      if (access_token) {
        // Store access token in memory; refresh token is already in httpOnly cookie
        TokenService.setTokens(access_token, refresh_token);
        queryClient.invalidateQueries({ queryKey: ["user"] });
      }
    },
  });
}

/** Login xato xabarini qaytaruvchi helper */
export function getLoginErrorMessage(err: unknown): string {
  const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
  return msg || "Kirishda xatolik yuz berdi. Qaytadan urinib ko'ring.";
}

/** Logout */
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation<void, Error>({
    mutationFn: async () => {
      await revokeFcmOnLogout();
      TokenService.clearTokens();
    },
    onSuccess: () => {
      queryClient.clear();
    },
  });
}
