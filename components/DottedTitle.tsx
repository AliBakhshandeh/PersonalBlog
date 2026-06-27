"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
};

type DottedTitleProps = {
  as: "h1" | "h2" | "h3";
  children: string;
  className?: string;
};

export function DottedTitle({ as, children, className = "" }: DottedTitleProps) {
  const Tag = as;
  const bleedX = as === "h1" ? 14 : 10;
  const bleedY = as === "h1" ? 18 : 14;
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const frameRef = useRef<number | null>(null);
  const startRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    const heading = headingRef.current;
    const canvas = canvasRef.current;
    if (!heading || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const buildParticles = () => {
      const styles = window.getComputedStyle(heading);
      const width = Math.max(1, Math.floor(heading.getBoundingClientRect().width));
      const totalWidth = width + bleedX * 2;
      const fontSize = parseFloat(styles.fontSize);
      const lineHeight = Number.isFinite(parseFloat(styles.lineHeight))
        ? parseFloat(styles.lineHeight)
        : fontSize * 1.08;
      const fontWeight = styles.fontWeight || "800";
      const fontFamily = styles.fontFamily;
      const words = children.split(" ");
      const lines: string[] = [];
      const sampler = document.createElement("canvas");
      const samplerContext = sampler.getContext("2d", { willReadFrequently: true });
      if (!samplerContext) return;

      samplerContext.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      let line = "";

      for (const word of words) {
        const nextLine = line ? `${line} ${word}` : word;
        if (samplerContext.measureText(nextLine).width > width && line) {
          lines.push(line);
          line = word;
        } else {
          line = nextLine;
        }
      }

      if (line) lines.push(line);

      const drawHeight = Math.ceil(heading.getBoundingClientRect().height);
      const totalHeight = drawHeight + bleedY * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(totalWidth * dpr);
      canvas.height = Math.floor(totalHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      sampler.width = totalWidth;
      sampler.height = totalHeight;
      samplerContext.clearRect(0, 0, totalWidth, totalHeight);
      samplerContext.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      samplerContext.textBaseline = "top";
      samplerContext.fillStyle = "#fff";

      lines.forEach((text, index) => {
        samplerContext.fillText(text, bleedX, bleedY + index * lineHeight);
      });

      const pixels = samplerContext.getImageData(0, 0, totalWidth, totalHeight).data;
      const particles: Particle[] = [];
      const step = fontSize > 60 ? 3 : 2;

      for (let y = 0; y < totalHeight; y += step) {
        for (let x = 0; x < totalWidth; x += step) {
          const index = (y * totalWidth + x) * 4;
          const alpha = pixels[index + 3] ?? 0;

          if (alpha > 70) {
            const strength = alpha / 255;
            particles.push({
              x,
              y,
              baseX: x,
              baseY: y,
              vx: 0,
              vy: 0,
              r: Math.max(0.38, strength * (fontSize > 60 ? 0.95 : 0.72)),
              alpha: Math.min(1, 0.5 + strength * 0.58),
            });
          }
        }
      }

      particlesRef.current = particles;
      startRenderRef.current();
    };

    const render = () => {
      frameRef.current = null;
      const bounds = canvas.getBoundingClientRect();
      context.clearRect(0, 0, bounds.width, bounds.height);
      let hasMotion = false;

      for (const particle of particlesRef.current) {
        const pointer = pointerRef.current;
        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const radius = as === "h1" ? 92 : 62;

          if (distance < radius) {
            const force = (1 - distance / radius) * (as === "h1" ? 3 : 2.3);
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }

        particle.vx += (particle.baseX - particle.x) * 0.045;
        particle.vy += (particle.baseY - particle.y) * 0.045;
        particle.vx *= 0.82;
        particle.vy *= 0.82;
        particle.x += particle.vx;
        particle.y += particle.vy;
        hasMotion = hasMotion || Math.abs(particle.vx) + Math.abs(particle.vy) > 0.03;

        context.globalAlpha = particle.alpha;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fillStyle = "#f5f2eb";
        context.fill();
      }

      context.globalAlpha = 1;
      if (pointerRef.current.active || hasMotion) {
        frameRef.current = requestAnimationFrame(render);
      }
    };

    startRenderRef.current = () => {
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(render);
      }
    };

    const observer = new ResizeObserver(buildParticles);
    observer.observe(heading);
    buildParticles();

    return () => {
      observer.disconnect();
      startRenderRef.current = () => {};
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [as, bleedX, bleedY, children]);

  const canvasStyle = {
    "--dotted-title-bleed-x": `${bleedX}px`,
    "--dotted-title-bleed-y": `${bleedY}px`,
  } as CSSProperties;

  return (
    <Tag ref={headingRef} className={`dotted-title ${className}`} aria-label={children}>
      <span className="dotted-title-fallback" aria-hidden="true">
        {children}
      </span>
      <canvas
        ref={canvasRef}
        className="dotted-title-canvas"
        style={canvasStyle}
        aria-hidden="true"
        onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top,
            active: true,
          };
          startRenderRef.current();
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
          startRenderRef.current();
        }}
      />
    </Tag>
  );
}
