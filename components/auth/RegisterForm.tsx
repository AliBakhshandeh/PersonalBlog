"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useRegisterMutation } from "@/services/auth/index.req";

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const registerMutation = useRegisterMutation();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const formData = new FormData(event.currentTarget);
    registerMutation.mutate(
      {
        name: formData.get("name"),
        email: formData.get("email"),
        mobile: formData.get("mobile"),
        password: formData.get("password"),
      },
      {
        onSuccess: () => {
          router.push("/blog");
          router.refresh();
        },
        onError: (error) => {
          setMessage(error instanceof Error ? error.message : "Registration failed.");
        },
      },
    );
  }

  return (
    <form className="auth-form" dir="ltr" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Mobile number
        <input name="mobile" type="tel" autoComplete="tel" placeholder="09123456789" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" minLength={8} required />
      </label>
      {message && <p className="form-message">{message}</p>}
      <button className="primary-action" type="submit" disabled={registerMutation.isPending}>
        {registerMutation.isPending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
