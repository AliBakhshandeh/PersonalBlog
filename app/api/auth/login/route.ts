import { NextResponse } from "next/server";
import { verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { findUserByEmail, toPublicUser } from "@/lib/auth/store";
import { validateLoginInput } from "@/lib/auth/validation";

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string };

  const parsed = validateLoginInput({
    email: body.email ?? "",
    password: body.password ?? "",
  });

  if (!parsed.ok) {
    return NextResponse.json({ message: parsed.message }, { status: 400 });
  }

  const user = await findUserByEmail(parsed.value.email);
  if (!user || !verifyPassword(parsed.value.password, user.passwordHash, user.passwordSalt)) {
    return NextResponse.json({ message: "ایمیل یا رمز عبور اشتباه است." }, { status: 401 });
  }

  const publicUser = toPublicUser(user);
  await createSession(publicUser);
  return NextResponse.json({ user: publicUser });
}

