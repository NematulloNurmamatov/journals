import { NextResponse } from "next/server";
import { clearAuthCookies } from "../cookies";

export async function POST() {
  await clearAuthCookies();
  return NextResponse.json({ success: true });
}
