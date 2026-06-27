export const post = {
  name: "post",
  title: "Post",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 120 } },
    { name: "excerpt", title: "Excerpt", type: "text", rows: 3 },
    {
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "object",
          name: "code",
          title: "Code block",
          fields: [
            { name: "language", title: "Language", type: "string" },
            { name: "code", title: "Code", type: "text" },
          ],
        },
      ],
    },
    { name: "categories", title: "Categories", type: "array", of: [{ type: "reference", to: [{ type: "category" }] }] },
    { name: "author", title: "Author", type: "reference", to: [{ type: "author" }] },
    { name: "publishedAt", title: "Published at", type: "datetime" },
    { name: "updatedAt", title: "Updated at", type: "datetime" },
    { name: "readingTime", title: "Reading time", type: "number" },
    { name: "isPinnedInBlog", title: "Pin in blog", type: "boolean", initialValue: false },
    { name: "isPinnedInLanding", title: "Pin in landing", type: "boolean", initialValue: false },
    { name: "viewsCount", title: "Views count", type: "number", initialValue: 0 },
    { name: "seoTitle", title: "SEO title", type: "string" },
    { name: "seoDescription", title: "SEO description", type: "text", rows: 3 },
  ],
};
