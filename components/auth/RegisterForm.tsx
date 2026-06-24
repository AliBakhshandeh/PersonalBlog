"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        mobile: formData.get("mobile"),
        password: formData.get("password"),
      }),
    });

    const payload = (await response.json()) as { message?: string };
    setIsSubmitting(false);

    if (!response.ok) {
      setMessage(payload.message ?? "ثبت‌نام انجام نشد.");
      return;
    }

    router.push("/blog");
    router.refresh();
  }

  return (
    <form className="auth-form" dir="rtl" onSubmit={handleSubmit}>
      <label>
        نام
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        ایمیل
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        شماره موبایل
        <input name="mobile" type="tel" autoComplete="tel" placeholder="09123456789" required />
      </label>
      <label>
        رمز عبور
        <input name="password" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      {message && <p className="form-message">{message}</p>}
      <button className="primary-action" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "در حال ساخت حساب..." : "ثبت‌نام"}
      </button>
    </form>
  );
}

