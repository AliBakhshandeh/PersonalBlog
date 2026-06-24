const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^(\+98|0098|0)?9\d{9}$|^\+[1-9]\d{7,14}$/;

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normalizeMobile(mobile: string) {
  return mobile.replace(/[\s()-]/g, "");
}

export function validateRegisterInput(input: {
  name: string;
  email: string;
  password: string;
  mobile: string;
}) {
  const name = input.name.trim();
  const email = normalizeEmail(input.email);
  const mobile = normalizeMobile(input.mobile);

  if (name.length < 2) return { ok: false as const, message: "نام باید حداقل دو کاراکتر باشد." };
  if (!emailPattern.test(email)) return { ok: false as const, message: "ایمیل معتبر نیست." };
  if (input.password.length < 8) {
    return { ok: false as const, message: "رمز عبور باید حداقل ۸ کاراکتر باشد." };
  }
  if (!mobilePattern.test(mobile)) {
    return { ok: false as const, message: "شماره موبایل معتبر نیست." };
  }

  return { ok: true as const, value: { name, email, password: input.password, mobile } };
}

export function validateLoginInput(input: { email: string; password: string }) {
  const email = normalizeEmail(input.email);

  if (!emailPattern.test(email)) return { ok: false as const, message: "ایمیل معتبر نیست." };
  if (!input.password) return { ok: false as const, message: "رمز عبور الزامی است." };

  return { ok: true as const, value: { email, password: input.password } };
}

