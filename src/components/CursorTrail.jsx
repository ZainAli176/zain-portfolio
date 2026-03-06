import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `
      position: fixed; inset: 0;
      pointer-events: none;
      z-index: 9997;
      mix-blend-mode: screen;
    `;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots = [];
    const MAX = 22;
    let mx = -100,
      my = -100;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dots.push({ x: mx, y: my, life: 1, size: Math.random() * 4 + 2 });
      if (dots.length > MAX) dots.shift();
    });

    let raf;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((dot, i) => {
        dot.life -= 0.045;
        if (dot.life <= 0) return;

        const alpha = dot.life * 0.65;
        const size = dot.size * dot.life;

        const grad = ctx.createRadialGradient(
          dot.x,
          dot.y,
          0,
          dot.x,
          dot.y,
          size * 3,
        );
        grad.addColorStop(0, `rgba(37,99,235,${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(37,99,235,0)");
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, size * 3, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < dots.length - 1; i++) {
        const a = dots[i],
          b = dots[i + 1];
        if (a.life <= 0 || b.life <= 0) continue;
        const alpha = Math.min(a.life, b.life) * 0.25;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(37,99,235,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }, []);

  return null;
}
