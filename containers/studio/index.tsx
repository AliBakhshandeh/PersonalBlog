import { SiteHeader } from "@/components/SiteHeader";
import { hasSanityConfig, sanityDataset, sanityProjectId } from "@/lib/sanity/env";
import { StudioLoader } from "@/components/StudioLoader";

export function StudioContainer() {
  if (hasSanityConfig) {
    return <StudioLoader />;
  }

  return (
    <main>
      <SiteHeader />
      <section className="auth-page studio-page" dir="rtl">
        <div className="auth-panel">
          <p className="eyebrow">Studio</p>
          <h1>مدیریت محتوای بلاگ</h1>
          <p>
            برای اتصال Studio، مقدار واقعی <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> را در{" "}
            <code>.env.local</code> قرار دهید. فایل لوکال ساخته شده و dataset فعلی <code>{sanityDataset}</code>{" "}
            است.
          </p>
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
