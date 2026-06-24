import { sanityDataset, sanityProjectId } from "@/lib/sanity/env";
import type { SanityImage } from "@/lib/sanity/types";

export function getSanityImageUrl(image?: SanityImage, width = 1200, height = 760) {
  const ref = image?.asset?._ref;
  if (!ref || !sanityProjectId || !sanityDataset) return image?.asset?.url ?? "";

  const [, id, dimensions, format] = ref.split("-");
  if (!id || !dimensions || !format) return "";

  return `https://cdn.sanity.io/images/${sanityProjectId}/${sanityDataset}/${id}-${dimensions}.${format}?w=${width}&h=${height}&fit=crop&auto=format`;
}

