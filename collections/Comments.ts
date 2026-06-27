import type { CollectionConfig } from "payload";

export const Comments: CollectionConfig = {
  slug: "comments",
  admin: {
    defaultColumns: ["authorName", "postSlug", "status", "createdAt"],
    useAsTitle: "authorName",
  },
  fields: [
    {
      name: "postSlug",
      type: "text",
      required: true,
    },
    {
      name: "authorName",
      type: "text",
      required: true,
    },
    {
      name: "message",
      type: "textarea",
      required: true,
      admin: {
        rows: 4,
        rtl: true,
      },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "pending",
      required: true,
      options: [
        { label: "Pending", value: "pending" },
        { label: "Approved", value: "approved" },
        { label: "Rejected", value: "rejected" },
      ],
    },
    {
      name: "approvedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
  ],
};
