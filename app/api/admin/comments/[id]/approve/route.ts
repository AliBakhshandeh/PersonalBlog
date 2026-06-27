import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { approveComment } from "@/lib/comments/store";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  const user = await getSessionUser();
  if (user?.role !== "admin") {
    return NextResponse.json({ message: "دسترسی ادمین لازم است." }, { status: 403 });
  }

  const { id } = await context.params;
  const comment = await approveComment(id);
  if (!comment) {
    return NextResponse.json({ message: "دیدگاه پیدا نشد." }, { status: 404 });
  }

  return NextResponse.json({ comment });
}
