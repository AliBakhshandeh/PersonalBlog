import Link from "next/link";
import type { PublicUser } from "@/lib/auth/types";
import type { BlogPost, Category } from "@/lib/sanity/types";
import { formatPersianDate } from "@/lib/sanity/format";

type BlogSidebarProps = {
  categories: Category[];
  popularPosts: BlogPost[];
  user: PublicUser | null;
};

export function BlogSidebar({ categories, popularPosts, user }: BlogSidebarProps) {
  return (
    <aside className="blog-sidebar" dir="rtl">
      <section>
        <h2>دسته‌بندی‌ها</h2>
        <div className="sidebar-links">
          {categories.map((category) => (
            <Link key={category._id} href={`/blog/category/${category.slug}`}>
              {category.title}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>پربازدیدها</h2>
        <div className="popular-list">
          {popularPosts.map((post) => (
            <Link key={post._id} href={`/blog/${post.slug}`}>
              <strong>{post.title}</strong>
              <span>{formatPersianDate(post.publishedAt)}</span>
            </Link>
          ))}
        </div>
      </section>

      {user && (
        <>
          {user.role === "admin" && (
            <section>
              <h2>مدیریت</h2>
              <div className="sidebar-links">
                <Link href="/admin/comments">تایید دیدگاه‌ها</Link>
              </div>
            </section>
          )}

          <section>
            <h2>نوشته‌های من</h2>
            <p>بعد از ورود، نوشته‌ها و پیش‌نویس‌های شخصی اینجا نمایش داده می‌شوند.</p>
          </section>

          <section>
            <h2>ذخیره‌شده‌ها</h2>
            <p>ذخیره نوشته‌ها برای مطالعه بعدی آماده توسعه است.</p>
          </section>

          <section>
            <h2>دنبال‌کردن</h2>
            <p>بخش دنبال‌کردن نویسنده‌ها و موضوعات بدون نمایش ایمیل یا موبایل کاربر آماده شده است.</p>
          </section>
        </>
      )}

      <section>
        <h2>آخرین دیدگاه‌ها</h2>
        <p>دیدگاه‌ها پس از تایید ادمین نمایش داده می‌شوند.</p>
      </section>
    </aside>
  );
}
