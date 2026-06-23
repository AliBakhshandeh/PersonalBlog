"use client";

import type { PointerEvent } from "react";
import { profile } from "@/lib/profile";

export function SkillGrid() {
  const updateTilt = (event: PointerEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 14;

    card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };

  const resetTilt = (event: PointerEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  };

  return (
    <div className="skill-grid">
      {profile.skills.map((skill) => (
        <div
          className="skill-card"
          key={skill.label}
          onPointerMove={updateTilt}
          onPointerLeave={resetTilt}
        >
          <skill.icon size={22} aria-hidden="true" />
          <div className="skill-card-copy">
            <span>{skill.label}</span>
            <p>{skill.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
