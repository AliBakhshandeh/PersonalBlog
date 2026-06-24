import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ثبت‌نام | Ali Bakhshandeh Ardestani",
  description: "ثبت‌نام در بلاگ با نام، ایمیل، رمز عبور و شماره موبایل.",
};

export default function RegisterPage() {
  return (
    <main>
      <SiteHeader />
      <section className="auth-page" dir="rtl">
        <div className="auth-panel">
          <p className="eyebrow">Register</p>
          <h1>ساخت حساب</h1>
          <p>ایمیل و شماره موبایل فقط برای حساب کاربری استفاده می‌شود و در سایت نمایش داده نمی‌شود.</p>
          <RegisterForm />
          <Link href="/login">قبلاً حساب ساخته‌اید؟ ورود</Link>
        </div>
      </section>
    </main>
  );
}

