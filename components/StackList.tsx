"use client";

import type { PointerEvent } from "react";
import { profile } from "@/lib/profile";

export function StackList() {
  const updateTilt = (event: PointerEvent<HTMLSpanElement>) => {
    const item = event.currentTarget;
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    item.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
    item.style.setProperty("--ry", `${((x - 0.5) * 16).toFixed(2)}deg`);
    item.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    item.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };

  const resetTilt = (event: PointerEvent<HTMLSpanElement>) => {
    const item = event.currentTarget;
    item.style.setProperty("--rx", "0deg");
    item.style.setProperty("--ry", "0deg");
    item.style.setProperty("--mx", "50%");
    item.style.setProperty("--my", "50%");
  };

  return (
    <div className="stack-list" aria-label="Technical stack">
      {profile.stack.map((item) => (
        <span
          className="stack-item"
          key={item}
          onPointerMove={updateTilt}
          onPointerLeave={resetTilt}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
