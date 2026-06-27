import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { LoginContainer } from "@/containers/login";

export const metadata: Metadata = {
  title: "Login | Ali Bakhshandeh Ardestani",
  description: "Login to the blog account with email and password.",
};

export default function LoginPage() {
  return (
    <main>
      <SiteHeader />
      <LoginContainer />
    </main>
  );
}
