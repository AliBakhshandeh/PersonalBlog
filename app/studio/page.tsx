import type { Metadata } from "next";
import { StudioContainer } from "@/containers/studio";

export const metadata: Metadata = {
  title: "Sanity Studio | Ali Bakhshandeh Ardestani",
  description: "Sanity Studio configuration route for managing blog posts.",
};

export default function StudioPage() {
  return <StudioContainer />;
}
