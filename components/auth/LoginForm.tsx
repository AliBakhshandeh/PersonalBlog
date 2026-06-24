"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = searchParams.get("next") ?? "/blog";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    const payload = (await response.json()) as { message?: string };
    setIsSubmitting(false);

    if (!response.ok) {
      setMessage(payload.message ?? "ورود انجام نشد.");
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <form className="auth-form" dir="rtl" onSubmit={handleSubmit}>
      <label>
        ایمیل
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        رمز عبور
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {message && <p className="form-message">{message}</p>}
      <button className="primary-action" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "در حال ورود..." : "ورود"}
      </button>
    </form>
  );
}

