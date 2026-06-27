import type { BlogImage } from "@/lib/blog/types";

export function getBlogImageUrl(image?: BlogImage) {
  return image?.asset?.url ?? "";
}
