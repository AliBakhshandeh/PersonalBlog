import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Login | Ali Bakhshandeh Ardestani",
  description: "Login to the blog account with email and password.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  redirect("/");
  return null;
}
