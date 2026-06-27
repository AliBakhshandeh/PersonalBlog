import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export function RegisterContainer() {
  return (
    <section className="auth-page" dir="ltr">
      <div className="auth-panel">
        <p className="eyebrow">Register</p>
        <h1>Create account</h1>
        <p>Email and mobile number are only used for your account and are never shown publicly.</p>
        <RegisterForm />
        <Link href="/login">Already have an account? Sign in</Link>
      </div>
    </section>
  );
}

