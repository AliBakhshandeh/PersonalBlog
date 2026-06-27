"use client";

import dynamic from "next/dynamic";

export const StudioLoader = dynamic(
  () => import("@/components/StudioClient").then((module) => module.StudioClient),
  {
    ssr: false,
  },
);
