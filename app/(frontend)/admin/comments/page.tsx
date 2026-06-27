import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCommentsPanel } from "@/components/blog/AdminCommentsPanel";
import { getSessionUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "مدیریت دیدگاه‌ها",
  description: "Approve pending blog comments.",
};

export default async function AdminCommentsPage() {
  const user = await getSessionUser();
  if (user?.role !== "admin") notFound();

  return (
    <main>
      <section className="blog-hero" dir="rtl">
        <p className="eyebrow">Admin</p>
        <h1>مدیریت دیدگاه‌ها</h1>
        <p>دیدگاه‌های تازه را بررسی و تایید کنید تا زیر نوشته نمایش داده شوند.</p>
        <div className="blog-hero-actions">
          <Link className="secondary-action" href="/blog">
            بازگشت به بلاگ
          </Link>
        </div>
      </section>
      <AdminCommentsPanel />
    </main>
  );
}
