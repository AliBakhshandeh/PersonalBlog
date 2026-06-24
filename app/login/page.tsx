import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/LoginForm";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "ورود | Ali Bakhshandeh Ardestani",
  description: "ورود به حساب کاربری بلاگ با ایمیل و رمز عبور.",
};

export default function LoginPage() {
  return (
    <main>
      <SiteHeader />
      <section className="auth-page" dir="rtl">
        <div className="auth-panel">
          <p className="eyebrow">Login</p>
          <h1>ورود به حساب</h1>
          <p>برای مدیریت نوشته‌های ذخیره‌شده و بخش‌های شخصی وارد شوید.</p>
          <Suspense fallback={<p className="form-message">در حال آماده‌سازی فرم...</p>}>
            <LoginForm />
          </Suspense>
          <Link href="/register">حساب ندارید؟ ثبت‌نام کنید</Link>
        </div>
      </section>
    </main>
  );
}

