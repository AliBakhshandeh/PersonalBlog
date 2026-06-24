export type SanityImage = {
  asset?: {
    _ref?: string;
    url?: string;
  };
  alt?: string;
};

export type Category = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
};

export type Author = {
  _id: string;
  name: string;
  slug?: string;
  bio?: string;
  image?: SanityImage;
};

export type PortableTextSpan = {
  _key?: string;
  _type: "span";
  text: string;
  marks?: string[];
};

export type PortableTextBlock = {
  _key?: string;
  _type: "block";
  style?: "normal" | "h2" | "h3" | "blockquote";
  children?: PortableTextSpan[];
  markDefs?: Array<{ _key: string; _type: string; href?: string }>;
  listItem?: "bullet" | "number";
};

export type CodeBlock = {
  _key?: string;
  _type: "code";
  language?: string;
  code?: string;
};

export type PostBlock = PortableTextBlock | CodeBlock;

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: SanityImage;
  content?: PostBlock[];
  categories: Category[];
  author?: Author;
  publishedAt: string;
  updatedAt?: string;
  readingTime?: number;
  isPinnedInBlog?: boolean;
  isPinnedInLanding?: boolean;
  viewsCount?: number;
  seoTitle?: string;
  seoDescription?: string;
};

