import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { CategoryList } from "@/components/blog/CategoryList";
import { SiteHeader } from "@/components/SiteHeader";
import { getCategories, getPostsByCategory } from "@/lib/sanity/queries";
import { siteUrl } from "@/lib/seo";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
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
  const { slug } = await params;
  const [categories, posts] = await Promise.all([getCategories(), getPostsByCategory(slug)]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <main>
      <SiteHeader />
      <section className="blog-hero blog-category-hero" dir="rtl">
        <p className="eyebrow">Category</p>
        <h1>{category.title}</h1>
        <p>{category.description ?? "نوشته‌های این دسته‌بندی را اینجا می‌خوانید."}</p>
      </section>
      <section className="section" dir="rtl">
        <CategoryList categories={categories} activeSlug={slug} />
        <BlogGrid posts={posts} emptyText="برای این دسته‌بندی هنوز نوشته‌ای منتشر نشده است." />
      </section>
    </main>
  );
}

