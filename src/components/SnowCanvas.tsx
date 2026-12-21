import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  opacity: number;
  tint: string;
}

const TINTS = ['rgba(255, 255, 255,', 'rgba(224, 242, 254,', 'rgba(186, 230, 253,'];

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const createFlake = (randomY = false): Snowflake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      radius: Math.random() * 2.2 + 0.9,
      speed: Math.random() * 0.95 + 0.35,
      drift: Math.random() * 0.8 - 0.4,
      opacity: Math.random() * 0.48 + 0.22,
      tint: TINTS[Math.floor(Math.random() * TINTS.length)],
    });

    const flakeCount = width < 768 ? 55 : 105;
    let flakes: Snowflake[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    flakes = Array.from({ length: flakeCount }, () => createFlake(true));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${f.tint} ${f.opacity})`;
        ctx.fill();

        if (!reducedMotion) {
          f.y += f.speed;
          f.x += Math.sin(f.y * 0.008) * 0.28 + f.drift * 0.35;
          if (f.y > height + 14) flakes[i] = createFlake(false);
          if (f.x > width + 14) f.x = -14;
          if (f.x < -14) f.x = width + 14;
        }
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
