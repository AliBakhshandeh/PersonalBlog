import { mkdir, readFile, writeFile } from "fs/promises";
import { randomUUID } from "crypto";
import { join } from "path";

export type BlogComment = {
  id: string;
  postSlug: string;
  authorName: string;
  message: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  approvedAt?: string;
};

const dataDir = join(process.cwd(), ".data");
const commentsPath = join(dataDir, "comments.json");

async function readComments() {
  try {
    const content = await readFile(commentsPath, "utf8");
    return JSON.parse(content) as BlogComment[];
  } catch {
    return [] as BlogComment[];
  }
}

async function writeComments(comments: BlogComment[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(commentsPath, JSON.stringify(comments, null, 2));
}

export async function getApprovedComments(postSlug: string) {
  const comments = await readComments();
  return comments
    .filter((comment) => comment.postSlug === postSlug && comment.status === "approved")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPendingComments() {
  const comments = await readComments();
  return comments
    .filter((comment) => comment.status === "pending")
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export async function createPendingComment(input: {
  postSlug: string;
  authorName: string;
  message: string;
}) {
  const comments = await readComments();
  const comment: BlogComment = {
    id: randomUUID(),
    postSlug: input.postSlug,
    authorName: input.authorName,
    message: input.message,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  comments.push(comment);
  await writeComments(comments);
  return comment;
}

export async function approveComment(id: string) {
  const comments = await readComments();
  const comment = comments.find((item) => item.id === id);
  if (!comment) return null;

  comment.status = "approved";
  comment.approvedAt = new Date().toISOString();
  await writeComments(comments);
  return comment;
}
