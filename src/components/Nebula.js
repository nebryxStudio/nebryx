"use client";

import { useEffect, useRef } from "react";

export default function NebulaBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const nebulaLayers = Array.from({ length: 3 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 600 + Math.random() * 500,
      speed: 0.15 + Math.random() * 0.3,
      color:
        Math.random() > 0.5
          ? "rgba(120, 60, 255, 0.05)" // purple
          : "rgba(40, 0, 80, 0.06)", // obsidian violet
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      nebulaLayers.forEach((n) => {
        const gradient = ctx.createRadialGradient(
          n.x,
          n.y,
          0,
          n.x,
          n.y,
          n.size
        );
        gradient.addColorStop(0, n.color);
        gradient.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);

        n.x += n.speed;
        n.y += n.speed * 0.3;

        if (n.x > w + n.size) n.x = -n.size;
        if (n.y > h + n.size) n.y = -n.size;
      });

      requestAnimationFrame(draw);
    };

    draw();

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none opacity-70"
    ></canvas>
  );
}
