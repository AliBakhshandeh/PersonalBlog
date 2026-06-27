import Link from "next/link";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { PinnedPosts } from "@/components/blog/PinnedPosts";
import { getSessionUser } from "@/lib/auth/session";
import { getAllPosts, getCategories, getPinnedBlogPosts, getPopularPosts } from "@/services/blog";

export async function BlogContainer() {
  const [posts, pinnedPosts, categories, popularPosts, user] = await Promise.all([
    getAllPosts(),
    getPinnedBlogPosts(),
    getCategories(),
    getPopularPosts(),
    getSessionUser(),
  ]);

  const pinnedIds = new Set(pinnedPosts.map((post) => post._id));
  const latestPosts = posts.filter((post) => !pinnedIds.has(post._id));

  return (
    <>
      <section className="blog-hero" dir="rtl">
        <p className="eyebrow">Blog</p>
        <h1>نوشته‌های فرانت‌اند و محصول</h1>
        <p>
          یادداشت‌هایی درباره ساخت رابط‌های کاربری سریع، سیستم‌های React و تجربه‌هایی که هم تمیز کار می‌کنند و هم خوب حس می‌شوند.
        </p>
        <div className="blog-hero-actions">
          <Link className="primary-action" href="/register">
            ساخت حساب
          </Link>
          <Link className="secondary-action" href="/login">
            ورود
          </Link>
        </div>
      </section>

      <section className="section blog-layout-section">
        <div className="blog-main" dir="rtl">
          <PinnedPosts posts={pinnedPosts} />
          <section className="blog-panel">
            <div className="blog-section-heading">
              <p className="eyebrow">Latest</p>
              <h2>تازه‌ترین نوشته‌ها</h2>
            </div>
            <BlogGrid posts={latestPosts.length ? latestPosts : posts} />
          </section>
        </div>
        <BlogSidebar categories={categories} popularPosts={popularPosts} user={user} />
      </section>
    </>
  );
}
