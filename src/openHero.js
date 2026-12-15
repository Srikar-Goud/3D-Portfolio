// Keep the same dial through the opening and the scroll-driven zoom.
export function openHero() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  // React can mount after the browser's initial fragment lookup.
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.id !== 'top') {
    target.scrollIntoView({ behavior: 'instant' });
    return;
  }
  if (motion.matches || scrollY || !Element.prototype.animate) return;

  const stage = document.querySelector('.stage');
  const watch = stage.querySelector('.timepiece');
  const scale = Math.min(0.46, 76 / watch.offsetWidth);
  const offset = (innerHeight - stage.offsetHeight) / 2;
  const animations = [];
  const events = new AbortController();
  document.body.classList.add('opening');

  function play(
    selector,
    frames,
    duration,
    delay = 0,
    easing = 'cubic-bezier(.65,0,.18,1)',
  ) {
    const animation = document.querySelector(selector).animate(frames, {
      duration,
      delay,
      easing,
      fill: 'both',
    });
    animation.pause();
    animations.push(animation);
    return animation;
  }

  const small = 'inset(calc(50% - 64px) calc(50% - 48px) round 12px)';
  const frame =
    'inset(calc(50% - 80px) calc(50% - min(34vw, 138px)) round 10px)';
  play(
    '.stage',
    [
      { clipPath: small, translate: '0 ' + offset + 'px' },
      { clipPath: frame, translate: '0 ' + offset + 'px', offset: 0.27 },
      { clipPath: 'inset(0 round 0px)', translate: '0 0' },
    ],
    980,
    520,
  );
  play(
    '.timepiece',
    [
      { scale: String(scale * 0.75), opacity: 0 },
      { scale: String(scale), opacity: 1, offset: 0.2 },
      {
        scale: String(scale),
        offset: 0.51,
        easing: 'cubic-bezier(.68,0,.16,1)',
      },
      { scale: '1' },
    ],
    1530,
    0,
    'linear',
  );
  // Individual rotate composes with the live time in the SVG transform.
  play('.minutes', { rotate: ['-120deg', '0deg'] }, 1080);
  play('.seconds', { rotate: ['-540deg', '0deg'] }, 1290);
  play('.studio', { opacity: [0, 1] }, 410, 510);
  play('.strap', { opacity: [0, 1] }, 480, 730);
  play('h1', { opacity: [0, 1], scale: ['.83', '1'] }, 720, 880);
  play('.frame', { opacity: [0, 1] }, 510, 1130);
  play('.dock', { opacity: [0, 1], translate: ['0 18px', '0 0'] }, 480, 1220);
  const last = play(
    'header',
    { opacity: [0, 1], translate: ['0 -12px', '0 0'] },
    500,
    1220,
  );

  function finish() {
    events.abort();
    clearTimeout(timeout);
    animations.forEach((animation) => animation.cancel());
    document.body.classList.remove('opening');
  }

  const timeout = setTimeout(finish, 1200);
  last.onfinish = finish;
  const options = { signal: events.signal, passive: true };
  for (const event of [
    'scroll',
    'keydown',
    'pointerdown',
    'pagehide',
    'resize',
  ]) {
    window.addEventListener(event, finish, options);
  }
  motion.addEventListener('change', finish, options);
  watch
    .querySelector('img')
    .decode()
    .then(() => {
      if (events.signal.aborted) return;
      clearTimeout(timeout);
      animations.forEach((animation) => animation.play());
    }, finish);
  return finish;
}
