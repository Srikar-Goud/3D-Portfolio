import React, { useEffect, useRef } from 'react';

export default function Space() {
  const scene = useRef(null);
  useEffect(() => {
    const container = scene.current;
    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const stars = Array.from({ length: 560 }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: 1 + Math.random() * 5,
    }));
    let x = 0,
      y = 0,
      frame,
      w,
      h;
    function render() {
      frame = null;
      const scroll = reduced.matches ? 0 : Math.min(h, window.scrollY);
      container.style.setProperty('--offset', scroll * 0.16 + y * 10 + 'px');
      container.style.setProperty('--pan', x * 14 + 'px');
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ede5ff';
      for (const star of stars) {
        const scale = 1 / star.depth;
        const px = (star.x * w + x * 60 * scale + w) % w;
        const py = (star.y * h + (scroll * 0.55 + y * 60) * scale + h) % h;
        ctx.globalAlpha = 0.16 + scale * 0.72;
        ctx.beginPath();
        ctx.arc(px, py, 0.25 + scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function schedule() {
      if (!frame && window.scrollY <= h && !reduced.matches)
        frame = requestAnimationFrame(render);
    }
    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      w = container.clientWidth;
      h = container.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.scale(ratio, ratio);
      x = y = 0;
      render();
    }
    function move(event) {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX / w - 0.5;
      y = event.clientY / h - 0.5;
      schedule();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    window.addEventListener('pointermove', move);
    window.addEventListener('scroll', schedule);
    reduced.addEventListener('change', resize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', schedule);
      reduced.removeEventListener('change', resize);
    };
  }, []);
  return (
    <div className="space" ref={scene} aria-hidden="true">
      <canvas />
      <img src="/orbit.webp" fetchPriority="high" alt="" />
    </div>
  );
}
