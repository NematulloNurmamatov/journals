import apiClient from "@/lib/api/client";
import type {
  CheckPhoneResponse,
  SendOtpBody,
  SendOtpResponse,
  LoginPhoneBody,
  LoginPhoneResponse,
} from "@/types";

// ─── OAuth (eski tizim — comment qilindi) ──────────────────────────────────
// import { AuthLoginBody, AuthLoginResponse, AuthorizeUrlResponse } from "@/types";
// import { REDIRECT_URL_JOURNAL } from "@/constants";
// const MAIN_URL = typeof window !== "undefined"
//   ? window.location.origin.replace(/^https?:\/\//, "") : "";
// const REDIRECT_URL = `${REDIRECT_URL_JOURNAL}/oauth/${MAIN_URL}`;
// export const authService = {
//   authorizeUrl: async (): Promise<AuthorizeUrlResponse> => {
//     const response = await apiClient.post<AuthorizeUrlResponse>("/auth/oauth/authorize/url", {
//       redirect_url: REDIRECT_URL,
//     });
//     return response.data;
//   },
//   authLogin: async (data: AuthLoginBody): Promise<AuthLoginResponse> => {
//     const response = await apiClient.post<AuthLoginResponse>("/auth/oauth/login", data);
//     return response.data;
//   },
// };
// ──────────────────────────────────────────────────────────────────────────────

// ─── Phone + OTP (yangi tizim) ────────────────────────────────────────────────

const urls = {
  checkPhoneNumber: "/auth-v2/check-phone-number",
  sendOtp: "/auth-v2/send-otp",
  login: "/auth-v2/login",
};

export const authService = {
  checkPhoneNumber: async (
    phoneNumber: string,
  ): Promise<CheckPhoneResponse & { isRegistered: boolean }> => {
    const response = await apiClient.get<CheckPhoneResponse>(urls.checkPhoneNumber, {
      params: { phone_number: phoneNumber },
    });
    return {
      ...response.data,
      isRegistered: response.data._code === "ALREADY_EXISTS",
    };
  },

  sendOtp: async (body: SendOtpBody): Promise<SendOtpResponse> => {
    const response = await apiClient.post<SendOtpResponse>(urls.sendOtp, body);
    return response.data;
  },

  loginByPhone: async (body: LoginPhoneBody): Promise<LoginPhoneResponse> => {
    const response = await apiClient.post<LoginPhoneResponse>(urls.login, body);
    return response.data;
  },
};
