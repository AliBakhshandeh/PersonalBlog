import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { RegisterContainer } from "@/containers/register";

export const metadata: Metadata = {
  title: "Register | Ali Bakhshandeh Ardestani",
  description: "Create a blog account with name, email, password, and mobile number.",
};

export default function RegisterPage() {
  return (
    <main>
      <SiteHeader />
      <RegisterContainer />
    </main>
  );
}
