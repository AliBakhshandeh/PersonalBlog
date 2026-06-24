import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { hasSanityConfig, sanityDataset, sanityProjectId } from "@/lib/sanity/env";

export const metadata: Metadata = {
  title: "Sanity Studio | Ali Bakhshandeh Ardestani",
  description: "Sanity Studio configuration route for managing blog posts.",
};

export default function StudioPage() {
  return (
    <main>
      <SiteHeader />
      <section className="auth-page studio-page" dir="rtl">
        <div className="auth-panel">
          <p className="eyebrow">Studio</p>
          <h1>مدیریت محتوای بلاگ</h1>
          {hasSanityConfig ? (
            <p>
              پروژه Sanity با شناسه <code>{sanityProjectId}</code> و dataset <code>{sanityDataset}</code>{" "}
              تنظیم شده است. برای اجرای Studio کامل، پکیج‌های Sanity را نصب و Studio embed را فعال کنید.
            </p>
          ) : (
            <p>
              برای اتصال Studio، envهای Sanity را در <code>.env.local</code> تنظیم کنید. مسیرهای بلاگ از
              همین حالا با fallback فارسی کار می‌کنند.
            </p>
          )}
          <div className="studio-env-list">
            <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>
            <code>NEXT_PUBLIC_SANITY_DATASET</code>
            <code>NEXT_PUBLIC_SANITY_API_VERSION</code>
            <code>SANITY_API_READ_TOKEN</code>
          </div>
        </div>
      </section>
    </main>
  );
}

