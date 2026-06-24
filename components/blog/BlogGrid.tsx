import type { BlogPost } from "@/lib/sanity/types";
import { BlogCard } from "@/components/blog/BlogCard";

type BlogGridProps = {
  posts: BlogPost[];
  emptyText?: string;
};

export function BlogGrid({ posts, emptyText = "هنوز نوشته‌ای برای نمایش وجود ندارد." }: BlogGridProps) {
  if (!posts.length) {
    return <p className="blog-empty" dir="rtl">{emptyText}</p>;
  }

  return (
    <div className="blog-grid">
      {posts.map((post) => (
        <BlogCard key={post._id} post={post} />
      ))}
    </div>
  );
}

