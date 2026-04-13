import { NextResponse } from "next/server";
import { getAuthCookies, setAuthCookies, clearAuthCookies } from "../cookies";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export async function GET() {
  try {
    const { refreshToken } = await getAuthCookies();

    if (!refreshToken) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const response = await fetch(`${API_URL}/auth/refresh-token?refresh_token=${refreshToken}`);

    if (!response.ok) {
      await clearAuthCookies();
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const data = await response.json();
    const { access, refresh } = data?.data || data || {};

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
