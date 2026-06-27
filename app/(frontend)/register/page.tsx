import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Register | Ali Bakhshandeh Ardestani",
  description: "Create a blog account with name, email, password, and mobile number.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  redirect("/");
  return null;
}
