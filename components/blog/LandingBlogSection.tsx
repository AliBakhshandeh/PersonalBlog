import Link from "next/link";
import { BlogCard } from "@/components/blog/BlogCard";
import { getPinnedLandingPosts } from "@/lib/sanity/queries";

export async function LandingBlogSection() {
  const posts = await getPinnedLandingPosts();

  return (
    <section id="blog-preview" className="section landing-blog-section" dir="rtl">
      <div className="section-heading section-heading-stacked">
        <p className="eyebrow">Blog</p>
        <h2>مطالب منتخب</h2>
        <p className="section-copy">
          یادداشت‌هایی درباره فرانت‌اند، معماری محصول، performance و تجربه ساخت سیستم‌های قابل نگهداری.
        </p>
      </div>
      <div className="landing-blog-grid">
        {posts.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>
      <Link className="secondary-action landing-blog-link" href="/blog">
        مشاهده همه نوشته‌ها
      </Link>
    </section>
  );
}

