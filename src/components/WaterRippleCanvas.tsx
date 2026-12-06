import React, { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Interactive ambient water caustic & ripple canvas for the Overview section,
 * evoking the private plunge pools and "Own the Blue" wellness sanctuary.
 */
export const WaterRippleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const ripples: Ripple[] = [];

    const addRipple = (x: number, y: number, maxRadius = 170) => {
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius,
        alpha: 0.45,
      });
      if (ripples.length > 24) {
        ripples.shift();
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (Math.random() > 0.65) {
        addRipple(e.clientX - rect.left, e.clientY - rect.top, 140);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      addRipple(e.clientX - rect.left, e.clientY - rect.top, 230);
    };

    window.addEventListener('resize', handleResize);
    const parent = canvas.parentElement;
    parent?.addEventListener('mousemove', handlePointerMove);
    parent?.addEventListener('click', handleClick);

    // Seed gentle ambient drops
    const ambientInterval = window.setInterval(() => {
      addRipple(Math.random() * width, Math.random() * height, 190);
    }, 2200);

    let tick = 0;
    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Subtle caustic shimmer bands
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, 'rgba(8, 47, 66, 0.94)');
      grad.addColorStop(0.5, 'rgba(13, 72, 97, 0.90)');
      grad.addColorStop(1, 'rgba(10, 50, 69, 0.95)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Soft organic light caustics
      for (let i = 0; i < 4; i++) {
        const cx = width * (0.2 + 0.22 * i) + Math.sin(tick + i) * 45;
        const cy = height * (0.35 + (i % 2) * 0.3) + Math.cos(tick * 0.8 + i) * 35;
        const rad = Math.max(width, height) * 0.32;
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        glow.addColorStop(0, 'rgba(75, 150, 178, 0.14)');
        glow.addColorStop(0.6, 'rgba(69, 142, 169, 0.05)');
        glow.addColorStop(1, 'rgba(8, 47, 66, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw expanding concentric water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 1.45;
        r.alpha *= 0.982;

        ctx.strokeStyle = `rgba(148, 224, 245, ${r.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (r.radius > 24) {
          ctx.strokeStyle = `rgba(148, 224, 245, ${r.alpha * 0.45})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (r.radius >= r.maxRadius || r.alpha < 0.015) {
          ripples.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(ambientInterval);
      window.removeEventListener('resize', handleResize);
      parent?.removeEventListener('mousemove', handlePointerMove);
      parent?.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
