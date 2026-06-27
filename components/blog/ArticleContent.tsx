import { PortableTextContent } from "@/components/blog/PortableTextContent";
import type { PostBlock } from "@/lib/blog/types";

type ArticleContentProps = {
  blocks?: PostBlock[];
};

export function ArticleContent({ blocks = [] }: ArticleContentProps) {
  return <PortableTextContent blocks={blocks} />;
}

