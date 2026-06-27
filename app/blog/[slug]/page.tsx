import type { Metadata } from "next";
import { BlogArticleContainer } from "@/containers/blog/[slug]";
import { SiteHeader } from "@/components/SiteHeader";
import { getSanityImageUrl } from "@/lib/sanity/image";
import { getPostBySlug } from "@/services/blog";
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
  return (
    <main>
      <SiteHeader />
      <BlogArticleContainer slug={slug} />
    </main>
  );
}
