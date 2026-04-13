import apiClient from "@/lib/api/client";
import type {
  CheckPhoneResponse,
  SendOtpBody,
  SendOtpResponse,
  LoginPhoneBody,
  LoginPhoneResponse,
} from "@/types";

const urls = {
  checkPhoneNumber: "/auth-v2/check-phone-number",
  sendOtp: "/auth-v2/send-otp",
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

  /** Login goes through Next.js API route to set httpOnly cookies */
  loginByPhone: async (body: LoginPhoneBody): Promise<LoginPhoneResponse> => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data: LoginPhoneResponse = await response.json();

    if (!response.ok) {
      throw { response: { data, status: response.status } };
    }

    return data;
  },
};
