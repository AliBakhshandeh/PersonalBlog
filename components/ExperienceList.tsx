"use client";

import type { PointerEvent } from "react";
import { profile } from "@/lib/profile";

export function ExperienceList() {
  const updateTilt = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    card.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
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
    <div className="timeline">
      {profile.experience.map((item) => (
        <article
          className="timeline-card"
          key={`${item.period}-${item.title}`}
          onPointerMove={updateTilt}
          onPointerLeave={resetTilt}
        >
          <time>{item.period}</time>
          <div>
            <h3>{item.title}</h3>
            <p className="company">{item.company}</p>
            <p>{item.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
