import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCategoryContainer } from "@/containers/blog/category/[slug]";
import { SiteHeader } from "@/components/SiteHeader";
import { getCategories } from "@/services/blog";
import { siteUrl } from "@/lib/seo";
import { isBlogEnabled } from "@/lib/blog/enabled";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  if (!isBlogEnabled()) {
    return {};
  }

  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);

  return {
    title: category ? `${category.title} | بلاگ` : "دسته‌بندی بلاگ",
    description: category?.description ?? "نوشته‌های فارسی دسته‌بندی‌شده در بلاگ.",
    alternates: {
      canonical: `${siteUrl}/blog/category/${slug}`,
    },
  };
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  if (!isBlogEnabled()) {
    notFound();
  }

  const { slug } = await params;
  return (
    <main>
      <SiteHeader />
      <BlogCategoryContainer slug={slug} />
    </main>
  );
}

