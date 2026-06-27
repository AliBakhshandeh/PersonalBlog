import { notFound } from "next/navigation";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { CategoryList } from "@/components/blog/CategoryList";
import { getCategories, getPostsByCategory } from "@/services/blog";

type BlogCategoryContainerProps = {
  slug: string;
};

export async function BlogCategoryContainer({ slug }: BlogCategoryContainerProps) {
  const [categories, posts] = await Promise.all([getCategories(), getPostsByCategory(slug)]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <>
      <section className="blog-hero blog-category-hero" dir="rtl">
        <p className="eyebrow">Category</p>
        <h1>{category.title}</h1>
        <p>{category.description ?? "نوشته‌های این دسته‌بندی را اینجا می‌خوانید."}</p>
      </section>
      <section className="section" dir="rtl">
        <CategoryList categories={categories} activeSlug={slug} />
        <BlogGrid posts={posts} emptyText="برای این دسته‌بندی هنوز نوشته‌ای منتشر نشده است." />
      </section>
    </>
  );
}

