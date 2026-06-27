import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { BlogContainer } from "@/containers/blog";
import { siteUrl } from "@/lib/seo";
import { isBlogEnabled } from "@/lib/blog/enabled";

export const metadata: Metadata = {
  title: "بلاگ | Ali Bakhshandeh Ardestani",
  description: "بلاگ فارسی علی بخشنده اردستانی درباره فرانت‌اند، Next.js، React، performance و معماری محصول.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
};

export default function BlogPage() {
  if (!isBlogEnabled()) {
    notFound();
  }

  return (
    <main>
      <SiteHeader />
      <BlogContainer />
    </main>
  );
}
