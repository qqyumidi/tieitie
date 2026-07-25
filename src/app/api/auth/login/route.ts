import { NextResponse } from "next/server";
import { validateCredentials } from "@/lib/auth";
import { AUTH_COOKIE } from "@/lib/seed";

export async function POST(req: Request) {
  const body = await req.json();
  const { username, password } = body as {
    username?: string;
    password?: string;
  };

  if (!username || !password || !validateCredentials(username, password)) {
    return NextResponse.json(
      { error: "账号或密码错误（演示：demo / demo123）" },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(AUTH_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return res;
}
