import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ali Bakhshandeh Ardestani Portfolio",
    short_name: "Ali Portfolio",
    description:
      "Personal CV and portfolio for Ali Bakhshandeh Ardestani, a senior front-end engineer building React and Next.js products.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
