import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";

export function LoginContainer() {
  return (
    <section className="auth-page" dir="ltr">
      <div className="auth-panel">
        <p className="eyebrow">Login</p>
        <h1>Welcome back</h1>
        <p>Sign in to manage saved posts and personal blog sections.</p>
        <Suspense fallback={<p className="form-message">Preparing the form...</p>}>
          <LoginForm />
        </Suspense>
        <Link href="/register">Do not have an account? Create one</Link>
      </div>
    </section>
  );
}

