import React, { useEffect, useRef } from 'react';
import { Sparkle } from 'lucide-react';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function ripple(node, x, y) {
  if (reduced() || node.childElementCount >= 10) return;
  const ring = document.createElement('i');
  ring.style.left = x + 'px';
  ring.style.top = y + 'px';
  node.append(ring);
  const anim = ring.animate(
    [
      { transform: 'scale(.05)', opacity: 0.95 },
      { transform: 'scale(1)', opacity: 0 },
    ],
    { duration: 1250, easing: 'ease-out' },
  );
  anim.onfinish = () => ring.remove();
}

// Fracture the glass overlay into independently moving facets around the impact.
function fracture(node, x, y) {
  if (reduced() || node.childElementCount) return;
  const r = Math.min(node.clientWidth * 0.48, 235);
  const count = 9;
  const point = (i, radius) => [
    Math.cos((i * 2 * Math.PI) / count) * radius,
    Math.sin((i * 2 * Math.PI) / count) * radius,
  ];
  const inner = Array.from({ length: count }, (_, i) =>
    point(i, r * (0.22 + Math.random() * 0.4)),
  );
  for (let i = 0; i < count; i++) {
    const a = inner[i],
      b = inner[(i + 1) % count];
    const edge = point(i, r),
      next = point(i + 1, r);
    for (const vertices of [
      [[0, 0], a, b],
      [a, b, next, edge],
    ]) {
      const shard = document.createElement('i');
      const xs = vertices.map((v) => v[0]),
        ys = vertices.map((v) => v[1]);
      const left = Math.min(...xs),
        top = Math.min(...ys);
      const path = vertices
        .map(([u, v]) => u - left + 'px ' + (v - top) + 'px')
        .join(',');
      const [dx, dy] = point(i + 0.5, r * (0.25 + Math.random() * 0.42));
      Object.assign(shard.style, {
        left: x + left + 'px',
        top: y + top + 'px',
        width: Math.max(...xs) - left + 'px',
        height: Math.max(...ys) - top + 'px',
        clipPath: 'polygon(' + path + ')',
        background:
          'linear-gradient(' +
          i * 23 +
          'deg,#fff9, #ffe1e112 40%,#a5b7ff52 85%,white)',
      });
      node.append(shard);
      const spin = (Math.random() - 0.5) * 110;
      const anim = shard.animate(
        [
          { transform: 'none', opacity: 1 },
          {
            transform:
              'translate(' +
              dx * 0.18 +
              'px,' +
              dy * 0.18 +
              'px) rotate(' +
              spin * 0.1 +
              'deg)',
            opacity: 0.9,
            offset: 0.23,
          },
          {
            transform:
              'translate(' +
              dx +
              'px,' +
              (dy + 120) +
              'px) rotate(' +
              spin +
              'deg) scale(.45)',
            opacity: 0,
          },
        ],
        { duration: 700 + Math.random() * 350, easing: 'ease-out' },
      );
      anim.onfinish = () => shard.remove();
    }
  }
}

export function Sunset() {
  const glass = useRef(null);
  const water = useRef(null);
  const last = useRef(0);
  function disturb(e) {
    if (
      e.type === 'pointermove' &&
      (e.pointerType !== 'mouse' || e.timeStamp - last.current < 160)
    )
      return;
    last.current = e.timeStamp;
    const box = water.current.getBoundingClientRect();
    ripple(water.current, e.clientX - box.left, e.clientY - box.top);
  }
  return (
    <div className="sunset">
      <div className="night" />
      <button
        className="glass"
        aria-label="Shatter glass"
        data-follow="Shatter"
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          fracture(
            glass.current,
            e.detail ? e.clientX - box.left : box.width / 2,
            e.detail ? e.clientY - box.top : box.height / 2,
          );
        }}
      >
        <span ref={glass} />
        <em>
          <Sparkle size={14} /> Shatter glass
        </em>
      </button>
      <div
        className="water"
        ref={water}
        onPointerMove={disturb}
        onPointerDown={disturb}
      />
    </div>
  );
}

export function Motion() {
  const light = useRef(null),
    label = useRef(null),
    level = useRef(null);
  useEffect(() => {
    const hero = document.querySelector('.scene');
    const sky = hero.querySelector('.night');
    const silk = document.querySelector('.silk');
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let pending = 0,
      height,
      sceneTop,
      range,
      silkStart,
      silkHeight;
    function render() {
      pending = 0;
      const y = window.scrollY;
      level.current.style.transform =
        'scaleY(' + Math.min(1, Math.max(0, y / range)) + ')';
      if (preference.matches) return;
      const t = Math.min(
        1,
        Math.max(0, (y - sceneTop + innerHeight * 0.38) / height),
      );
      sky.style.opacity = t;
      silk.style.transform =
        'translateY(' +
        Math.min(12, Math.max(-12, (24 * (y - silkStart)) / silkHeight - 12)) +
        '%)';
    }
    function schedule() {
      if (!pending) pending = requestAnimationFrame(render);
    }
    function measure() {
      height = hero.offsetHeight;
      sceneTop = hero.getBoundingClientRect().top + scrollY;
      range = Math.max(1, document.body.scrollHeight - innerHeight);
      silkStart = silk.parentElement.offsetTop - innerHeight;
      silkHeight = innerHeight + silk.parentElement.offsetHeight;
      schedule();
    }
    function track(e) {
      if (e.pointerType !== 'mouse' || preference.matches) return;
      const text = e.target.closest('[data-follow]')?.dataset.follow;
      if (label.current.textContent !== (text || ''))
        label.current.textContent = text || '';
      const pos = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
      const local = e.target.closest('dialog')?.querySelector('.flash');
      const beam = local || light.current;
      beam.style.transform = pos;
      beam.style.opacity = 1;
      if (local) light.current.style.opacity = 0;
      label.current.style.transform = pos;
    }
    function hide() {
      const local = document.querySelector('dialog[open] .flash');
      if (local) local.style.opacity = 0;
      light.current.style.opacity = 0;
      label.current.textContent = '';
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pointermove', track);
    document.documentElement.addEventListener('pointerleave', hide);
    preference.addEventListener('change', measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(pending);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('pointermove', track);
      document.documentElement.removeEventListener('pointerleave', hide);
      preference.removeEventListener('change', measure);
    };
  }, []);
  return (
    <div aria-hidden="true">
      <div ref={light} className="flash" />
      <div ref={label} className="follow" />
      <div className="pour" ref={level} />
    </div>
  );
}
