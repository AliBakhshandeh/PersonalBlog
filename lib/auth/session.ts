import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import type { PublicUser } from "@/lib/auth/types";

const cookieName = "ali_blog_session";
const maxAge = 60 * 60 * 24 * 14;

function secret() {
  return process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET ?? "local-development-secret-change-me";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function encode(user: PublicUser) {
  const payload = Buffer.from(JSON.stringify(user)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decode(value?: string) {
  if (!value) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const expectedBuffer = Buffer.from(expected, "hex");
  const signatureBuffer = Buffer.from(signature, "hex");
  if (
    expectedBuffer.length !== signatureBuffer.length ||
    !timingSafeEqual(expectedBuffer, signatureBuffer)
  ) {
    return null;
  }

  try {
    const user = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PublicUser;
    return {
      ...user,
      role: user.role ?? "user",
    };
  } catch {
    return null;
  }
}

export async function createSession(user: PublicUser) {
  const cookieStore = await cookies();
  cookieStore.set(cookieName, encode(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  return decode(cookieStore.get(cookieName)?.value);
}
