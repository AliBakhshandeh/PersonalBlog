import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { getPendingComments } from "@/lib/comments/store";

export async function GET() {
  const user = await getSessionUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ message: "دسترسی ادمین لازم است." }, { status: 403 });
  }

  const comments = await getPendingComments();
  return NextResponse.json({ comments });
}
