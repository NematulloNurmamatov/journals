import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services";
import type { LoginPhoneBody, LoginPhoneResponse, SendOtpBody, SendOtpResponse } from "@/types";
import { TokenService } from "../client";
import { revokeFcmOnLogout } from "@/lib/api/revokeFcmOnLogout";

// ─── OAuth (eski tizim — comment qilindi) ──────────────────────────────────
// import type { AuthLoginBody, AuthLoginResponse, AuthorizeUrlResponse } from "@/types";
// export const authKeys = { all: ["auth"] as const, authorizeUrl: () => [...authKeys.all, "authorizeUrl"] as const };
// export function useAuthorizeUrl() {
//   return useMutation<AuthorizeUrlResponse, Error>({ mutationFn: authService.authorizeUrl });
// }
// export function useLogin() {
//   const queryClient = useQueryClient();
//   return useMutation<AuthLoginResponse, Error, AuthLoginBody>({
//     mutationFn: authService.authLogin,
//     onSuccess: (data) => {
//       if (data.access) { TokenService.setTokens(data.access, data.refresh); queryClient.invalidateQueries({ queryKey: ["user"] }); }
//     },
//   });
// }
// ──────────────────────────────────────────────────────────────────────────────

// ─── Phone + OTP (yangi tizim) ────────────────────────────────────────────────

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

/** Telefon orqali login — muvaffaqiyatda tokenlar saqlanadi */
export function useAuthPhoneLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation<LoginPhoneResponse, Error, LoginPhoneBody>({
    mutationFn: (body) => authService.loginByPhone(body),
    onSuccess: (data) => {
      const { access_token, refresh_token } = data?.data || {};
      if (access_token) {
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
