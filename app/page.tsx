import type { Metadata } from "next";
import HomeContainer from "@/containers/home";
import { siteDescription, siteTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
};

export default function HomePage() {
  return <HomeContainer />;
}
