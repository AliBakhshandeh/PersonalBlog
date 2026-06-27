import { fallbackCategories, fallbackPosts } from "@/lib/blog/fallback";
import { getPayloadClient } from "@/lib/payload/client";
import type { BlogPost, Category } from "@/lib/blog/types";

type PayloadDoc = Record<string, any>;

function sortByDate(posts: BlogPost[]) {
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

import type { PostBlock } from "@/lib/blog/types";

function normalizeContent(content?: string | unknown[]): PostBlock[] {
  if (Array.isArray(content)) {
    return content as PostBlock[];
  }

  return (content ?? "")
    .toString()
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((text) => ({
      _type: "block" as const,
      style: "normal" as const,
      children: [{ _type: "span" as const, text }],
    }));
}

function mapCategory(category: PayloadDoc): Category {
  return {
    _id: String(category.id),
    title: category.title,
    slug: category.slug,
    description: category.description,
  };
}

function mapPost(post: PayloadDoc): BlogPost {
  const coverImage = typeof post.coverImage === "object" && post.coverImage
    ? {
        asset: {
          url: post.coverImage.url,
        },
        alt: post.coverImage.alt,
      }
    : undefined;

  return {
    _id: String(post.id),
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    coverImage,
    content: normalizeContent(post.content),
    categories: Array.isArray(post.categories)
      ? post.categories.filter((category) => typeof category === "object").map(mapCategory)
      : [],
    author:
      typeof post.author === "object" && post.author
        ? {
            _id: String(post.author.id),
            name: post.author.name ?? post.author.email ?? "نویسنده",
          }
        : undefined,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    readingTime: post.readingTime,
    isPinnedInBlog: post.isPinnedInBlog,
    isPinnedInLanding: post.isPinnedInLanding,
    viewsCount: post.viewsCount,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
  };
}

async function findPosts(options: Record<string, any>) {
  try {
    const payload = await getPayloadClient();
    const result = await payload.find({
      ...options,
      collection: "posts",
      depth: 2,
      limit: 100,
    });

    return result.docs.map(mapPost);
  } catch {
    return [];
  }
}

export async function getAllPosts() {
  const posts = await findPosts({
    sort: "-publishedAt",
    where: {
      publishedAt: {
        less_than_equal: new Date().toISOString(),
      },
    },
  });

  return posts?.length ? posts : sortByDate(fallbackPosts);
}

export async function getLatestPosts(limit = 4) {
  const posts = await findPosts({
    limit,
    sort: "-publishedAt",
    where: {
      publishedAt: {
        less_than_equal: new Date().toISOString(),
      },
    },
  });

  return posts?.length ? posts : sortByDate(fallbackPosts).slice(0, limit);
}

export async function getPinnedBlogPosts() {
  const posts = await findPosts({
    sort: "-publishedAt",
    where: {
      and: [
        { isPinnedInBlog: { equals: true } },
        { publishedAt: { less_than_equal: new Date().toISOString() } },
      ],
    },
  });

  return posts?.length ? posts : sortByDate(fallbackPosts.filter((post) => post.isPinnedInBlog));
}

export async function getPinnedLandingPosts() {
  const posts = await findPosts({
    limit: 4,
    sort: "-publishedAt",
    where: {
      and: [
        { isPinnedInLanding: { equals: true } },
        { publishedAt: { less_than_equal: new Date().toISOString() } },
      ],
    },
  });

  if (posts?.length) return posts;
  const fallbackPinned = sortByDate(fallbackPosts.filter((post) => post.isPinnedInLanding));
  return fallbackPinned.length ? fallbackPinned.slice(0, 4) : getLatestPosts(4);
}

export async function getPostBySlug(slug: string) {
  const posts = await findPosts({
    limit: 1,
    where: {
      slug: {
        equals: slug,
      },
    },
  });

  return posts[0] ?? fallbackPosts.find((item) => item.slug === slug) ?? null;
}

export async function getCategories() {
  try {
    const payload = await getPayloadClient();
    const categories = await payload.find({
      collection: "categories",
      limit: 100,
      sort: "title",
    });

    return categories.docs.length ? categories.docs.map(mapCategory) : fallbackCategories;
  } catch {
    return fallbackCategories;
  }
}

export async function getPostsByCategory(slug: string) {
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);
  const posts = category
    ? await findPosts({
        sort: "-publishedAt",
        where: {
          and: [
            { categories: { contains: category._id } },
            { publishedAt: { less_than_equal: new Date().toISOString() } },
          ],
        },
      })
    : [];

  return posts?.length
    ? posts
    : sortByDate(fallbackPosts.filter((post) => post.categories.some((category) => category.slug === slug)));
}

export async function getPopularPosts(limit = 4) {
  const posts = await findPosts({
    limit,
    sort: "-viewsCount,-publishedAt",
    where: {
      publishedAt: {
        less_than_equal: new Date().toISOString(),
      },
    },
  });

  return posts?.length ? posts : sortByDate(fallbackPosts).slice(0, limit);
}
