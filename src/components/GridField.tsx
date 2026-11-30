import { useEffect, useRef } from "react";

const GAP = 56;

/**
 * Clean, minimal designer-like broken grid background with an ambient flowing
 * wave animation. No mouse tracking or interactive overlays.
 */
export function GridField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = time * 0.001;
      const startX = (width % GAP) / 2;
      const startY = (height % GAP) / 2;

      // 1. Broken Grid Lines (subtle dashed rhythm)
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6, 28, 6]);

      // Vertical broken lines
      for (let x = startX; x <= width + GAP; x += GAP) {
        const sx = Math.round(x) + 0.5;
        const waveX = Math.sin(t * 0.8 + sx * 0.005) * 0.5 + 0.5;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.025 + 0.02 * waveX})`;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
        ctx.stroke();
      }

      // Horizontal broken lines
      for (let y = startY; y <= height + GAP; y += GAP) {
        const sy = Math.round(y) + 0.5;
        const waveY = Math.sin(t * 0.8 + sy * 0.005 + Math.PI / 3) * 0.5 + 0.5;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.025 + 0.02 * waveY})`;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.lineTo(width, sy);
        ctx.stroke();
      }

      ctx.setLineDash([]); // Reset dash for crosshairs

      // 2. Micro Crosshairs with subtle ambient wave flow
      const waveFront = (t * 45) % (width + height + 500);

      for (let x = startX; x <= width; x += GAP) {
        for (let y = startY; y <= height; y += GAP) {
          const sx = Math.round(x) + 0.5;
          const sy = Math.round(y) + 0.5;

          const diagPos = sx + sy;
          const distToWave = Math.abs(diagPos - waveFront);
          const wavePulse = distToWave < 220 ? Math.cos((distToWave / 220) * (Math.PI / 2)) : 0;

          const alpha = 0.05 + 0.09 * wavePulse;
          const arm = 3.5;

          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }

      // 3. Smooth Radial Vignette Mask
      ctx.globalCompositeOperation = "destination-in";
      const vignette = ctx.createRadialGradient(
        width / 2,
        height * 0.42,
        Math.min(width, height) * 0.15,
        width / 2,
        height * 0.45,
        Math.max(width, height) * 0.78,
      );
      vignette.addColorStop(0, "rgba(0,0,0,1)");
      vignette.addColorStop(0.65, "rgba(0,0,0,0.85)");
      vignette.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (time: number) => {
      draw(time);
      if (running) raf = requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      if (reduce.matches) draw(0);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
        return;
      }
      if (reduce.matches) {
        draw(0);
        return;
      }
      running = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    const onReduce = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        running = false;
        draw(0);
        return;
      }
      running = true;
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduce.matches) draw(0);
    else raf = requestAnimationFrame(loop);

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", onReduce);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />;
}
