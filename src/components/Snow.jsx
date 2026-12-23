import { useEffect, useRef } from "react";
import { isChristmas } from "../config.js";

// Falling snow over the whole site. Mouse clicks go straight through it (pointer-events: none).
export default function Snow() {
  const canvasRef = useRef(null);
  const on = isChristmas();

  useEffect(() => {
    if (!on) return undefined;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, flakes = [];

    const make = (anywhere) => {
      const star = Math.random() < 0.3;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -20,
        r: star ? 3.5 + Math.random() * 5 : 1.1 + Math.random() * 2.6,
        star,
        vy: 0.35 + Math.random() * 1.0,
        phase: Math.random() * Math.PI * 2,
        sway: 0.006 + Math.random() * 0.014,
        amp: 0.25 + Math.random() * 0.8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.02,
        a: 0.55 + Math.random() * 0.45,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(140, Math.max(40, Math.round(w / 13)));
      while (flakes.length < count) flakes.push(make(true));
      flakes.length = count;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.shadowColor = "rgba(35, 85, 170, 0.55)"; // faint blue edge, so the flakes also show on white areas
      ctx.shadowBlur = 3;
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#fff";
      ctx.lineCap = "round";
      for (const f of flakes) {
        f.phase += f.sway;
        f.x += Math.sin(f.phase) * f.amp;
        f.y += f.vy;
        f.rot += f.vr;
        if (f.y > h + 20) Object.assign(f, make(false), { x: Math.random() * w });
        if (f.x < -20) f.x = w + 20;
        if (f.x > w + 20) f.x = -20;
        ctx.globalAlpha = f.a;
        if (f.star) {
          ctx.lineWidth = Math.max(1, f.r * 0.28);
          ctx.beginPath();
          for (let k = 0; k < 3; k++) {
            const ang = f.rot + (k * Math.PI) / 3;
            const dx = Math.cos(ang) * f.r, dy = Math.sin(ang) * f.r;
            ctx.moveTo(f.x - dx, f.y - dy);
            ctx.lineTo(f.x + dx, f.y + dy);
          }
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw); // pause while the tab is hidden
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [on]);

  if (!on) return null;
  return <canvas ref={canvasRef} className="snow" aria-hidden="true" />;
}
