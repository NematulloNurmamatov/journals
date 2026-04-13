import { NextResponse } from "next/server";
import { getAuthCookies } from "../cookies";

export async function GET() {
  const { accessToken } = await getAuthCookies();
  return NextResponse.json({
    authenticated: !!accessToken,
    access_token: accessToken,
  });
}
