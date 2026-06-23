"use client";

import { useEffect, useRef } from "react";

export function CursorFollower() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const cursor = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const follower = { x: cursor.x, y: cursor.y };
    let frame = 0;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      cursor.x = event.clientX;
      cursor.y = event.clientY;
      document.documentElement.classList.add("has-cursor");
      document.body.classList.add("has-cursor");
      ring.classList.add("is-visible");
      dot.classList.add("is-visible");
      document.documentElement.classList.toggle(
        "cursor-on-action",
        Boolean((event.target as Element | null)?.closest("a, button, .skill-card")),
      );
      document.body.classList.toggle(
        "cursor-on-action",
        Boolean((event.target as Element | null)?.closest("a, button, .skill-card")),
      );
      dot.style.transform = `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      follower.x += (cursor.x - follower.x) * 0.18;
      follower.y += (cursor.y - follower.y) * 0.18;
      ring.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", move);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
      document.documentElement.classList.remove("cursor-on-action");
      document.body.classList.remove("has-cursor");
      document.body.classList.remove("cursor-on-action");
      ring.classList.remove("is-visible");
      dot.classList.remove("is-visible");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
