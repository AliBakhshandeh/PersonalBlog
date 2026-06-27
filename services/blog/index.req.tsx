"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllPosts, getCategories, getPinnedLandingPosts, getPostBySlug } from "@/services/blog";

export function usePostsQuery() {
  return useQuery({
    queryKey: ["blog", "posts"],
    queryFn: getAllPosts,
  });
}

export function useLandingPostsQuery() {
  return useQuery({
    queryKey: ["blog", "landing-posts"],
    queryFn: getPinnedLandingPosts,
  });
}

export function usePostQuery(slug: string) {
  return useQuery({
    queryKey: ["blog", "post", slug],
    queryFn: () => getPostBySlug(slug),
    enabled: Boolean(slug),
  });
}

export function useCategoriesQuery() {
  return useQuery({
    queryKey: ["blog", "categories"],
    queryFn: getCategories,
  });
}

