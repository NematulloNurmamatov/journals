import { NextResponse } from "next/server";
import { getAuthCookies, setAuthCookies, clearAuthCookies } from "../cookies";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

function refreshUrl(refreshToken: string) {
  return `${API_URL}/auth/refresh-token?refresh_token=${encodeURIComponent(refreshToken)}`;
}

async function callBackendRefresh(refreshToken: string): Promise<Response> {
  const url = refreshUrl(refreshToken);
  let response = await fetch(url, { method: "POST" });
  if (!response.ok && response.status === 405) {
    response = await fetch(url, { method: "GET" });
  }
  return response;
}

export async function GET() {
  try {
    const { refreshToken } = await getAuthCookies();

    if (!refreshToken) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const response = await callBackendRefresh(refreshToken);

    if (!response.ok) {
      await clearAuthCookies();
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const data = await response.json();
    const raw = data?.data || data || {};
    const access = raw.access ?? raw.access_token;
    const refresh = raw.refresh ?? raw.refresh_token;

    if (access) {
      await setAuthCookies(access, refresh || refreshToken);
      return NextResponse.json({ access_token: access, authenticated: true });
    }

    await clearAuthCookies();
    return NextResponse.json({ authenticated: false }, { status: 401 });
  } catch {
    await clearAuthCookies();
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
