import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContent } from "@/components/blog/ArticleContent";
import { BlogCard } from "@/components/blog/BlogCard";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPersianDate, readingTimeLabel } from "@/lib/sanity/format";
import { getSanityImageUrl } from "@/lib/sanity/image";
import { getAllPosts, getPostBySlug } from "@/lib/sanity/queries";
import { siteUrl } from "@/lib/seo";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  const image = getSanityImageUrl(post.coverImage, 1200, 630);

  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: image ? [{ url: image, width: 1200, height: 630, alt: post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = (await getAllPosts())
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);
  const coverUrl = getSanityImageUrl(post.coverImage, 1400, 820);

  return (
    <main>
      <SiteHeader />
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
    </main>
  );
}

