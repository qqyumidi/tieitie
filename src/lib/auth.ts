import { cookies } from "next/headers";
import { AUTH_COOKIE, DEMO_USER } from "./seed";

export function validateCredentials(username: string, password: string) {
  return (
    username.trim() === DEMO_USER.username &&
    password === DEMO_USER.password
  );
}

export async function isAuthenticated() {
  const jar = await cookies();
  return jar.get(AUTH_COOKIE)?.value === "1";
}

export async function requireAuth() {
  return isAuthenticated();
}
