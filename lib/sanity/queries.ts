import { hasSanityConfig, sanityApiVersion, sanityDataset, sanityProjectId, sanityReadToken } from "@/lib/sanity/env";
import { fallbackCategories, fallbackPosts } from "@/lib/sanity/fallback";
import type { BlogPost, Category } from "@/lib/sanity/types";

const postProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  content,
  "categories": categories[]->{ _id, title, "slug": slug.current, description },
  "author": author->{ _id, name, "slug": slug.current, bio, image },
  publishedAt,
  updatedAt,
  readingTime,
  isPinnedInBlog,
  isPinnedInLanding,
  viewsCount,
  seoTitle,
  seoDescription
}`;

async function sanityFetch<T>(query: string, params: Record<string, string | number | boolean> = {}) {
  if (!hasSanityConfig) return null;

  const url = new URL(
    `https://${sanityProjectId}.api.sanity.io/v${sanityApiVersion}/data/query/${sanityDataset}`,
  );
  url.searchParams.set("query", query);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(`$${key}`, JSON.stringify(value));
  });

  const response = await fetch(url, {
    headers: sanityReadToken ? { Authorization: `Bearer ${sanityReadToken}` } : undefined,
    next: { revalidate: 60 },
  });

  if (!response.ok) return null;
  const payload = (await response.json()) as { result?: T };
  return payload.result ?? null;
}

function sortByDate(posts: BlogPost[]) {
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getAllPosts() {
  const posts = await sanityFetch<BlogPost[]>(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) ${postProjection}`,
  );

  return posts?.length ? posts : sortByDate(fallbackPosts);
}

export async function getLatestPosts(limit = 4) {
  const posts = await sanityFetch<BlogPost[]>(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc)[0...$limit] ${postProjection}`,
    { limit },
  );

  return posts?.length ? posts : sortByDate(fallbackPosts).slice(0, limit);
}

export async function getPinnedBlogPosts() {
  const posts = await sanityFetch<BlogPost[]>(
    `*[_type == "post" && isPinnedInBlog == true && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) ${postProjection}`,
  );

  return posts?.length ? posts : sortByDate(fallbackPosts.filter((post) => post.isPinnedInBlog));
}

export async function getPinnedLandingPosts() {
  const posts = await sanityFetch<BlogPost[]>(
    `*[_type == "post" && isPinnedInLanding == true && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc)[0...4] ${postProjection}`,
  );

  if (posts?.length) return posts;
  const fallbackPinned = sortByDate(fallbackPosts.filter((post) => post.isPinnedInLanding));
  return fallbackPinned.length ? fallbackPinned.slice(0, 4) : getLatestPosts(4);
}

export async function getPostBySlug(slug: string) {
  const post = await sanityFetch<BlogPost | null>(
    `*[_type == "post" && slug.current == $slug && defined(slug.current)][0] ${postProjection}`,
    { slug },
  );

  return post ?? fallbackPosts.find((item) => item.slug === slug) ?? null;
}

export async function getCategories() {
  const categories = await sanityFetch<Category[]>(
    `*[_type == "category"] | order(title asc) { _id, title, "slug": slug.current, description }`,
  );

  return categories?.length ? categories : fallbackCategories;
}

export async function getPostsByCategory(slug: string) {
  const posts = await sanityFetch<BlogPost[]>(
    `*[_type == "post" && defined(slug.current) && $slug in categories[]->slug.current && publishedAt <= now()] | order(publishedAt desc) ${postProjection}`,
    { slug },
  );

  return posts?.length
    ? posts
    : sortByDate(fallbackPosts.filter((post) => post.categories.some((category) => category.slug === slug)));
}

export async function getPopularPosts(limit = 4) {
  const posts = await sanityFetch<BlogPost[]>(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(viewsCount desc, publishedAt desc)[0...$limit] ${postProjection}`,
    { limit },
  );

  return posts?.length ? posts : sortByDate(fallbackPosts).slice(0, limit);
}

