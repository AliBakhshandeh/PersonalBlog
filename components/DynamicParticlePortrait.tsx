"use client";

import dynamic from "next/dynamic";

type DynamicParticlePortraitProps = {
  src: string;
};

const ParticlePortrait = dynamic(
  () => import("@/components/ParticlePortrait").then((module) => module.ParticlePortrait),
  {
    ssr: false,
    loading: () => (
      <div className="portrait-shell portrait-shimmer grid place-items-center bg-black" aria-hidden="true">
        <span className="portrait-loading">Rendering point field</span>
      </div>
    ),
  },
);

export function DynamicParticlePortrait({ src }: DynamicParticlePortraitProps) {
  return <ParticlePortrait src={src} />;
}
