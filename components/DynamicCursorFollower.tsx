"use client";

import dynamic from "next/dynamic";

const CursorFollower = dynamic(
  () => import("@/components/CursorFollower").then((module) => module.CursorFollower),
  { ssr: false },
);

export function DynamicCursorFollower() {
  return <CursorFollower />;
}
