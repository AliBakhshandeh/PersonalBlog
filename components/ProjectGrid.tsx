"use client";

import type { PointerEvent } from "react";
import { profile } from "@/lib/profile";

export function ProjectGrid() {
  const updateTilt = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    card.style.setProperty("--rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };

  const resetTilt = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  };

  return (
    <div className="project-grid">
      {profile.projects.map((project) => (
        <article
          className="project-card"
          key={project.title}
          onPointerMove={updateTilt}
          onPointerLeave={resetTilt}
        >
          <project.icon size={24} aria-hidden="true" />
          <p>{project.tag}</p>
          <h3>{project.title}</h3>
          <span>{project.detail}</span>
        </article>
      ))}
    </div>
  );
}
