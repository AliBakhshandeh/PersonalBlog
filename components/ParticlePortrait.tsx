"use client";

import { useEffect, useRef, useState } from "react";

type Dot = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
};

type ParticlePortraitProps = {
  src: string;
};

export function ParticlePortrait({ src }: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotsRef = useRef<Dot[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const frameRef = useRef<number | null>(null);
  const startRenderRef = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = src;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(box.width * dpr));
      canvas.height = Math.max(1, Math.floor(box.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (image.complete) buildDots(image, canvas);
    };

    const buildDots = (loadedImage: HTMLImageElement, target: HTMLCanvasElement) => {
      const { width, height } = target.getBoundingClientRect();
      if (!width || !height) return;

      const sampler = document.createElement("canvas");
      sampler.width = Math.floor(width);
      sampler.height = Math.floor(height);
      const samplerContext = sampler.getContext("2d", { willReadFrequently: true });
      if (!samplerContext) return;

      const imageRatio = loadedImage.width / loadedImage.height;
      const canvasRatio = width / height;
      let drawWidth = width;
      let drawHeight = height;
      let drawX = 0;
      let drawY = 0;

      if (imageRatio > canvasRatio) {
        drawHeight = height;
        drawWidth = height * imageRatio;
        drawX = (width - drawWidth) / 2;
      } else {
        drawWidth = width;
        drawHeight = width / imageRatio;
        drawY = (height - drawHeight) / 2;
      }

      const zoom = 1.52;
      drawWidth *= zoom;
      drawHeight *= zoom;
      drawX = (width - drawWidth) / 2;
      drawY = (height - drawHeight) / 2 - height * 0.01;

      samplerContext.drawImage(loadedImage, drawX, drawY, drawWidth, drawHeight);
      const pixels = samplerContext.getImageData(0, 0, sampler.width, sampler.height).data;
      const dots: Dot[] = [];
      const step = width < 520 ? 3 : 4;
      const centerBoost = width * 0.52;

      for (let y = step; y < height - step; y += step) {
        for (let x = step; x < width - step; x += step) {
          const index = (Math.floor(y) * sampler.width + Math.floor(x)) * 4;
          const red = pixels[index] ?? 0;
          const green = pixels[index + 1] ?? 0;
          const blue = pixels[index + 2] ?? 0;
          const brightness = red * 0.299 + green * 0.587 + blue * 0.114;
          const dx = x - width * 0.55;
          const dy = y - height * 0.42;
          const centerFalloff = Math.max(0, 1 - Math.hypot(dx, dy) / centerBoost);
          const signal = brightness / 255 + centerFalloff * 0.24;

          if (signal > 0.14 && Math.random() < Math.min(0.98, signal * 1.22)) {
            dots.push({
              x: x + (Math.random() - 0.5) * 0.65,
              y: y + (Math.random() - 0.5) * 0.65,
              baseX: x,
              baseY: y,
              vx: 0,
              vy: 0,
              r: Math.max(0.32, signal * 1.28),
              alpha: Math.min(0.96, 0.18 + signal * 0.82),
            });
          }
        }
      }

      dotsRef.current = dots;
      setReady(true);
      startRenderRef.current();
    };

    const render = () => {
      frameRef.current = null;
      const { width, height } = canvas.getBoundingClientRect();
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#000";
      context.fillRect(0, 0, width, height);
      let hasMotion = false;

      for (const dot of dotsRef.current) {
        const pointer = pointerRef.current;
        if (pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const distance = Math.max(1, Math.hypot(dx, dy));
          const radius = width < 520 ? 92 : 118;

          if (distance < radius) {
            const force = (1 - distance / radius) * 3.2;
            dot.vx += (dx / distance) * force;
            dot.vy += (dy / distance) * force;
          }
        }

        dot.vx += (dot.baseX - dot.x) * 0.035;
        dot.vy += (dot.baseY - dot.y) * 0.035;
        dot.vx *= 0.84;
        dot.vy *= 0.84;
        dot.x += dot.vx;
        dot.y += dot.vy;
        hasMotion = hasMotion || Math.abs(dot.vx) + Math.abs(dot.vy) > 0.035;

        context.globalAlpha = dot.alpha;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        context.fillStyle = "#fff";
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

    image.onload = () => {
      resize();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      startRenderRef.current = () => {};
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [src]);

  const updatePointer = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      active: true,
    };
    startRenderRef.current();
  };

  return (
    <div
      className={`portrait-shell${ready ? "" : " portrait-shimmer"}`}
      role="img"
      aria-label="Interactive stippled portrait"
    >
      <canvas
        ref={canvasRef}
        className="particle-portrait"
        onPointerMove={updatePointer}
        onPointerEnter={updatePointer}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
      />
      {!ready && <div className="portrait-loading">Rendering point field</div>}
    </div>
  );
}
