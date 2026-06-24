import Link from "next/link";
import { Clock, Pin } from "lucide-react";
import { formatPersianDate, readingTimeLabel } from "@/lib/sanity/format";
import { getSanityImageUrl } from "@/lib/sanity/image";
import type { BlogPost } from "@/lib/sanity/types";

type BlogCardProps = {
  post: BlogPost;
  featured?: boolean;
};

export function BlogCard({ post, featured = false }: BlogCardProps) {
  const imageUrl = getSanityImageUrl(post.coverImage, featured ? 1400 : 900, featured ? 820 : 540);

  return (
    <article className={featured ? "blog-card blog-card-featured" : "blog-card"} dir="rtl">
      <Link className="blog-card-media" href={`/blog/${post.slug}`} aria-label={post.title}>
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={post.coverImage?.alt ?? post.title} loading="lazy" />
        ) : (
          <span>{post.title}</span>
        )}
      </Link>
      <div className="blog-card-body">
        <div className="blog-card-meta">
          {post.isPinnedInBlog && (
            <span>
              <Pin size={14} aria-hidden="true" />
              سنجاق‌شده
            </span>
          )}
          <time dateTime={post.publishedAt}>{formatPersianDate(post.publishedAt)}</time>
          <span>
            <Clock size={14} aria-hidden="true" />
            {readingTimeLabel(post.readingTime)}
          </span>
        </div>
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <div className="blog-card-categories">
          {post.categories?.map((category) => (
            <Link key={category._id} href={`/blog/category/${category.slug}`}>
              {category.title}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

