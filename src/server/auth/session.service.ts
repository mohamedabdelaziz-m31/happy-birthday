import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { APP_CONFIG } from "@/config/constants";
import { env } from "@/config/env";
import { apiResponse } from "@/server/http/response";

function sign(payload: string): string {
  return crypto.createHmac("sha256", env.sessionSecret).update(payload).digest("hex");
}

function timingSafeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export const sessionService = {
  cookieName: APP_CONFIG.SESSION_COOKIE_NAME,

  cookieOptions: {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.isProduction,
    path: "/",
    maxAge: APP_CONFIG.SESSION_MAX_AGE_SECONDS,
  },

  verifyPassword(password: string): boolean {
    return timingSafeEquals(password, env.adminPassword);
  },

  createToken(): string {
    const expiresAt = Date.now() + APP_CONFIG.SESSION_MAX_AGE_SECONDS * 1000;
    const payload = `admin:${expiresAt}`;
    return `${payload}.${sign(payload)}`;
  },

  verifyToken(token: string | undefined): boolean {
    if (!token) return false;
    const dotIdx = token.lastIndexOf(".");
    if (dotIdx === -1) return false;

    const payload = token.slice(0, dotIdx);
    const signature = token.slice(dotIdx + 1);
    if (!timingSafeEquals(signature, sign(payload))) return false;

    const [, expiresRaw] = payload.split(":");
    const expiresAt = Number(expiresRaw);
    return Number.isFinite(expiresAt) && Date.now() < expiresAt;
  },

  async isAuthenticated(): Promise<boolean> {
    const store = await cookies();
    return this.verifyToken(store.get(this.cookieName)?.value);
  },

  async requireAdmin(): Promise<NextResponse | null> {
    const authenticated = await this.isAuthenticated();
    return authenticated ? null : apiResponse.forbidden("Unauthorized");
  },
};
