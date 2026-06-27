export const comment = {
  name: "comment",
  title: "Comment",
  type: "document",
  fields: [
    { name: "postSlug", title: "Post slug", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "authorName", title: "Author name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "message", title: "Message", type: "text", rows: 4, validation: (Rule: any) => Rule.required() },
    {
      name: "status",
      title: "Status",
      type: "string",
      initialValue: "pending",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Rejected", value: "rejected" },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    { name: "createdAt", title: "Created at", type: "datetime", initialValue: () => new Date().toISOString() },
    { name: "approvedAt", title: "Approved at", type: "datetime" },
  ],
};
