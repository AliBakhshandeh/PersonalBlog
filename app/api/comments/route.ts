import { NextResponse } from "next/server";
import { createPendingComment, getApprovedComments } from "@/lib/comments/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const postSlug = searchParams.get("postSlug")?.trim();

  if (!postSlug) {
    return NextResponse.json({ message: "شناسه نوشته نامعتبر است." }, { status: 400 });
  }

  const comments = await getApprovedComments(postSlug);
  return NextResponse.json({ comments });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    postSlug?: string;
    authorName?: string;
    message?: string;
  };

  const postSlug = body.postSlug?.trim();
  const authorName = body.authorName?.trim();
  const message = body.message?.trim();

  if (!postSlug || !authorName || !message || message.length < 3) {
    return NextResponse.json({ message: "نام و متن دیدگاه را کامل وارد کنید." }, { status: 400 });
  }

  await createPendingComment({ postSlug, authorName, message });
  return NextResponse.json({
    message: "دیدگاه شما ثبت شد و پس از تایید ادمین نمایش داده می‌شود.",
  });
}
