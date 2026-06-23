"use client";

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

type NavDottedTextProps = {
  text: string;
};

export function NavDottedText({ text }: NavDottedTextProps) {
  const shellRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const frameRef = useRef<number | null>(null);
  const startRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    const shell = shellRef.current;
    const textElement = textRef.current;
    const canvas = canvasRef.current;
    if (!shell || !textElement || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const buildParticles = () => {
      const styles = window.getComputedStyle(textElement);
      const bounds = textElement.getBoundingClientRect();
      const width = Math.max(1, Math.ceil(bounds.width));
      const height = Math.max(1, Math.ceil(bounds.height));
      const fontSize = parseFloat(styles.fontSize);
      const fontWeight = styles.fontWeight || "800";
      const fontFamily = styles.fontFamily;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const sampler = document.createElement("canvas");
      const samplerContext = sampler.getContext("2d", { willReadFrequently: true });
      if (!samplerContext) return;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      sampler.width = width;
      sampler.height = height;
      samplerContext.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      samplerContext.textBaseline = "middle";
      samplerContext.fillStyle = "#fff";
      samplerContext.fillText(text, 0, height / 2);

      const pixels = samplerContext.getImageData(0, 0, width, height).data;
      const particles: Particle[] = [];
      const step = fontSize >= 22 ? 2 : 1;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = pixels[index + 3] ?? 0;

          if (alpha > 64) {
            const strength = alpha / 255;
            particles.push({
              x,
              y,
              baseX: x,
              baseY: y,
              vx: 0,
              vy: 0,
              r: Math.max(0.34, strength * (fontSize >= 22 ? 0.76 : 0.48)),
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
      const width = canvas.getBoundingClientRect().width;
      const height = canvas.getBoundingClientRect().height;
      context.clearRect(0, 0, width, height);
      let hasMotion = false;

      for (const particle of particlesRef.current) {
        const pointer = pointerRef.current;
        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const radius = Math.max(34, height * 1.7);

          if (distance < radius) {
            const force = (1 - distance / radius) * 1.55;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }

        particle.vx += (particle.baseX - particle.x) * 0.05;
        particle.vy += (particle.baseY - particle.y) * 0.05;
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
    observer.observe(textElement);
    buildParticles();

    return () => {
      observer.disconnect();
      startRenderRef.current = () => {};
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [text]);

  return (
    <span
      ref={shellRef}
      className="nav-dotted-text"
      onPointerMove={(event) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const bounds = canvas.getBoundingClientRect();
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
    >
      <span ref={textRef} className="nav-dotted-source">
        {text}
      </span>
      <canvas ref={canvasRef} className="nav-dotted-canvas" />
    </span>
  );
}
