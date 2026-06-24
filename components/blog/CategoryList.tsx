import Link from "next/link";
import type { Category } from "@/lib/sanity/types";

type CategoryListProps = {
  categories: Category[];
  activeSlug?: string;
};

export function CategoryList({ categories, activeSlug }: CategoryListProps) {
  return (
    <div className="category-list" dir="rtl" aria-label="دسته‌بندی‌ها">
      <Link className={!activeSlug ? "is-active" : ""} href="/blog">
        همه
      </Link>
      {categories.map((category) => (
        <Link
          key={category._id}
          className={category.slug === activeSlug ? "is-active" : ""}
          href={`/blog/category/${category.slug}`}
        >
          {category.title}
        </Link>
      ))}
    </div>
  );
}

