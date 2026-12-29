"use client";

import { useEffect, useRef } from "react";

interface ParticleImageTransitionProps {
  src: string;
  alt: string;
  onComplete?: () => void;
}

const COLS = 100;
const ROWS = 50; // 100 * 50 = 5,000 dots
const WIDTH = 600; // Retina 2x crisp canvas
const HEIGHT = 300;

interface Dot {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  r: number;
  g: number;
  b: number;
  tr: number;
  tg: number;
  tb: number;
}

function sampleImageColors(img: HTMLImageElement): Uint8ClampedArray {
  const off = document.createElement("canvas");
  off.width = COLS;
  off.height = ROWS;
  const ctx = off.getContext("2d");
  if (!ctx) return new Uint8ClampedArray(COLS * ROWS * 4);

  // object-cover math
  const imgRatio = img.naturalWidth / img.naturalHeight || 2;
  const boxRatio = COLS / ROWS;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, COLS, ROWS);
  return ctx.getImageData(0, 0, COLS, ROWS).data;
}

export default function ParticleImageTransition({
  src,
  alt,
  onComplete,
}: ParticleImageTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const rafRef = useRef<number | null>(null);
  const currentImgRef = useRef<HTMLImageElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (cancelled) return;
      const pixels = sampleImageColors(img);
      const cellW = WIDTH / COLS;
      const cellH = HEIGHT / ROWS;

      // First render: draw crisp image immediately without exploding
      if (dotsRef.current.length === 0) {
        const initial: Dot[] = [];
        for (let row = 0; row < ROWS; row++) {
          for (let col = 0; col < COLS; col++) {
            const idx = (row * COLS + col) * 4;
            const tx = col * cellW + cellW / 2;
            const ty = row * cellH + cellH / 2;
            initial.push({
              x: tx,
              y: ty,
              tx,
              ty,
              vx: 0,
              vy: 0,
              r: pixels[idx],
              g: pixels[idx + 1],
              b: pixels[idx + 2],
              tr: pixels[idx],
              tg: pixels[idx + 1],
              tb: pixels[idx + 2],
            });
          }
        }
        dotsRef.current = initial;
        currentImgRef.current = img;
        ctx.drawImage(img, 0, 0, WIDTH, HEIGHT);
        return;
      }

      // Subsequent renders: explode 5,000 dots outward then rearrange into new image
      const dots = dotsRef.current;
      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const i = row * COLS + col;
          const idx = i * 4;
          const d = dots[i];
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.6 + Math.random() * 4.8;
          d.vx = Math.cos(angle) * speed;
          d.vy = Math.sin(angle) * speed;
          d.tx = col * cellW + cellW / 2;
          d.ty = row * cellH + cellH / 2;
          d.tr = pixels[idx];
          d.tg = pixels[idx + 1];
          d.tb = pixels[idx + 2];
        }
      }

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const startTime = performance.now();
      const totalDuration = 1250;

      function tick(now: number) {
        if (cancelled || !ctx) return;
        const globalP = Math.min(1, (now - startTime) / totalDuration);

        ctx.fillStyle = "#181C2B";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const col = i % COLS;
          const row = (i / COLS) | 0;
          // Diagonal sweeping wave delay (0 -> 0.28)
          const delay = ((col / COLS) * 0.72 + (row / ROWS) * 0.28) * 0.28;
          const localP = Math.max(0, Math.min(1, (globalP - delay) / (1 - delay)));

          // Smooth bell scatter + cubic ease-in-out morph
          const scatter = Math.sin(localP * Math.PI) * (1 - localP * 0.35);
          const morph =
            localP < 0.5
              ? 4 * localP * localP * localP
              : 1 - Math.pow(-2 * localP + 2, 3) / 2;

          const px = d.x + (d.tx - d.x) * morph + d.vx * scatter * 16;
          const py = d.y + (d.ty - d.y) * morph + d.vy * scatter * 16;
          const cr = (d.r + (d.tr - d.r) * morph) | 0;
          const cg = (d.g + (d.tg - d.g) * morph) | 0;
          const cb = (d.b + (d.tb - d.b) * morph) | 0;
          const size = 5.0 + scatter * 1.4;
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }

        // Silky final cross-fade into crisp full-res image during last 15%
        if (globalP > 0.85) {
          ctx.save();
          ctx.globalAlpha = (globalP - 0.85) / 0.15;
          ctx.drawImage(img, 0, 0, WIDTH, HEIGHT);
          ctx.restore();
        }

        if (globalP < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          for (let i = 0; i < dots.length; i++) {
            const d = dots[i];
            d.x = d.tx;
            d.y = d.ty;
            d.r = d.tr;
            d.g = d.tg;
            d.b = d.tb;
          }
          currentImgRef.current = img;
          ctx.drawImage(img, 0, 0, WIDTH, HEIGHT);
          onCompleteRef.current?.();
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      aria-label={alt}
      role="img"
      className="h-full w-full object-cover"
    />
  );
}
