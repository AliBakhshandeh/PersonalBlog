import { getPayloadClient } from "@/lib/payload/client";

export type BlogComment = {
  id: string;
  postSlug: string;
  authorName: string;
  message: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  approvedAt?: string;
};

function mapComment(comment: any): BlogComment {
  return {
    id: String(comment.id),
    postSlug: comment.postSlug,
    authorName: comment.authorName,
    message: comment.message,
    status: comment.status,
    createdAt: comment.createdAt,
    approvedAt: comment.approvedAt,
  };
}

export async function getApprovedComments(postSlug: string) {
  const payload = await getPayloadClient();
  const comments = await payload.find({
    collection: "comments",
    limit: 100,
    sort: "-createdAt",
    where: {
      and: [{ postSlug: { equals: postSlug } }, { status: { equals: "approved" } }],
    },
  });

  return comments.docs.map(mapComment);
}

export async function getPendingComments() {
  const payload = await getPayloadClient();
  const comments = await payload.find({
    collection: "comments",
    limit: 100,
    sort: "createdAt",
    where: {
      status: {
        equals: "pending",
      },
    },
  });

  return comments.docs.map(mapComment);
}

export async function createPendingComment(input: {
  postSlug: string;
  authorName: string;
  message: string;
}) {
  const payload = await getPayloadClient();
  const comment = await payload.create({
    collection: "comments",
    data: {
      postSlug: input.postSlug,
      authorName: input.authorName,
      message: input.message,
      status: "pending",
    },
  });

  return mapComment(comment);
}

export async function approveComment(id: string) {
  const payload = await getPayloadClient();

  try {
    const comment = await payload.update({
      id,
      collection: "comments",
      data: {
        status: "approved",
        approvedAt: new Date().toISOString(),
      },
    });

    return mapComment(comment);
  } catch {
    return null;
  }
}
