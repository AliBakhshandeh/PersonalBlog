import type { BlogPost } from "@/lib/sanity/types";
import { BlogCard } from "@/components/blog/BlogCard";

type PinnedPostsProps = {
  posts: BlogPost[];
};

export function PinnedPosts({ posts }: PinnedPostsProps) {
  if (!posts.length) return null;

  return (
    <section className="blog-panel pinned-posts" dir="rtl" aria-label="مطالب سنجاق‌شده">
      <div className="blog-section-heading">
        <p className="eyebrow">Pinned</p>
        <h2>مطالب منتخب بلاگ</h2>
      </div>
      <div className="pinned-grid">
        {posts.map((post, index) => (
          <BlogCard key={post._id} post={post} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}

