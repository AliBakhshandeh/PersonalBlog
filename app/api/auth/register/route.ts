import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { createUser, toPublicUser } from "@/lib/auth/store";
import { validateRegisterInput } from "@/lib/auth/validation";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    password?: string;
    mobile?: string;
  };

  const parsed = validateRegisterInput({
    name: body.name ?? "",
    email: body.email ?? "",
    password: body.password ?? "",
    mobile: body.mobile ?? "",
  });

  if (!parsed.ok) {
    return NextResponse.json({ message: parsed.message }, { status: 400 });
  }

  const { hash, salt } = hashPassword(parsed.value.password);

  try {
    const user = await createUser({
      name: parsed.value.name,
      email: parsed.value.email,
      mobile: parsed.value.mobile,
      passwordHash: hash,
      passwordSalt: salt,
    });
    const publicUser = toPublicUser(user);
    await createSession(publicUser);
    return NextResponse.json({ user: publicUser });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_EXISTS") {
      return NextResponse.json({ message: "این ایمیل قبلاً ثبت شده است." }, { status: 409 });
    }

    return NextResponse.json({ message: "ثبت‌نام انجام نشد." }, { status: 500 });
  }
}

