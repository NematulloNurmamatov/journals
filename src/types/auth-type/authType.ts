// ─── OAuth (eski tizim — comment qilindi) ──────────────────────────────────
// export interface AuthorizeUrlBody {
//   redirect_url: string;
// }
// export interface AuthorizeUrlResponse {
//   status: number;
//   code: string | null;
//   message: string | null;
//   data: { login_url: string; redirect_url: string };
// }
// export interface AuthLoginBody { code: string; }
// export interface AuthLoginResponse { access: string; refresh: string; }
// ──────────────────────────────────────────────────────────────────────────────

// ─── Phone + OTP (yangi tizim) ────────────────────────────────────────────────

export enum CHECK_PHONE_CODE {
  ALREADY_EXISTS = "ALREADY_EXISTS",
  NOT_FOUND = "NOT_FOUND",
}

export interface CheckPhoneResponse {
  _code: CHECK_PHONE_CODE;
  message: string;
}

export interface SendOtpBody {
  phone: string;
}

export interface SendOtpResponse {
  data: {
    session_id: string;
  };
}

export interface LoginPhoneBody {
  code: string;
  session_id: string;
  full_name?: string;
  science_id?: string;
}

export interface LoginPhoneResponse {
  data: {
    access_token: string;
    refresh_token: string;
  };
}

export interface OrcidAuthorizeUrlData {
  authorize_uri: string;
  redirect_uri: string;
}

export interface OrcidAuthorizeUrlResponse {
  data: OrcidAuthorizeUrlData;
  status: number;
}

export interface OrcidConnectBody {
  code: string;
  redirect_uri: string;
}

export interface UserData {
  id: number;
  science_id: string;
  pin: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  full_name: string;
  phone_number: string;
  email: string;
  gender: number;
  birth_date: string;
  birth_place: string;
  passport_number: string;
  personal_address: string;
  photo: string;
  role: string;
}
