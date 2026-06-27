"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useLoginMutation } from "@/services/auth/index.req";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [message, setMessage] = useState("");
  const loginMutation = useLoginMutation();

  const redirectTo = searchParams.get("next") ?? "/blog";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const formData = new FormData(event.currentTarget);
    loginMutation.mutate(
      {
        email: formData.get("email"),
        password: formData.get("password"),
      },
      {
        onSuccess: () => {
          router.push(redirectTo);
          router.refresh();
        },
        onError: (error) => {
          setMessage(error instanceof Error ? error.message : "Login failed.");
        },
      },
    );
  }

  return (
    <form className="auth-form" dir="ltr" onSubmit={handleSubmit}>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {message && <p className="form-message">{message}</p>}
      <button className="primary-action" type="submit" disabled={loginMutation.isPending}>
        {loginMutation.isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
