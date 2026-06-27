import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContent } from "@/components/blog/ArticleContent";
import { BlogCard } from "@/components/blog/BlogCard";
import { CommentForm } from "@/components/blog/CommentForm";
import { getApprovedComments } from "@/lib/comments/store";
import { formatPersianDate, readingTimeLabel } from "@/lib/sanity/format";
import { getSanityImageUrl } from "@/lib/sanity/image";
import { getAllPosts, getPostBySlug } from "@/services/blog";

type BlogArticleContainerProps = {
  slug: string;
};

export async function BlogArticleContainer({ slug }: BlogArticleContainerProps) {
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [relatedPosts, comments] = await Promise.all([
    getAllPosts().then((posts) => posts.filter((item) => item.slug !== post.slug).slice(0, 3)),
    getApprovedComments(post.slug),
  ]);
  const coverUrl = getSanityImageUrl(post.coverImage, 1400, 820);

  return (
    <>
      <article className="article-page" dir="rtl">
        <Link className="blog-back-link" href="/blog">
          بازگشت به بلاگ
        </Link>
        <header className="article-header">
          <div className="blog-card-categories">
            {post.categories?.map((category) => (
              <Link key={category._id} href={`/blog/category/${category.slug}`}>
                {category.title}
              </Link>
            ))}
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-meta">
            <time dateTime={post.publishedAt}>{formatPersianDate(post.publishedAt)}</time>
            <span>{readingTimeLabel(post.readingTime)}</span>
          </div>
        </header>
        {coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="article-cover" src={coverUrl} alt={post.coverImage?.alt ?? post.title} />
        )}
        <ArticleContent blocks={post.content} />
      </article>

      <section className="section comments-section" dir="rtl">
        <div className="blog-section-heading">
          <p className="eyebrow">Comments</p>
          <h2>دیدگاه‌ها</h2>
        </div>
        <CommentForm postSlug={post.slug} />
        <div className="comments-list">
          {comments.length ? (
            comments.map((comment) => (
              <article key={comment.id} className="comment-item">
                <strong>{comment.authorName}</strong>
                <p>{comment.message}</p>
                <time dateTime={comment.createdAt}>{formatPersianDate(comment.createdAt)}</time>
              </article>
            ))
          ) : (
            <p className="blog-empty">هنوز دیدگاهی تایید نشده است.</p>
          )}
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="section" dir="rtl">
          <div className="blog-section-heading">
            <p className="eyebrow">Related</p>
            <h2>نوشته‌های مرتبط</h2>
          </div>
          <div className="blog-grid">
            {relatedPosts.map((item) => (
              <BlogCard key={item._id} post={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
