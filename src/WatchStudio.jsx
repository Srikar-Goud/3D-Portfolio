import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Shuffle, Clock3, Orbit, Binary } from 'lucide-react';
import { Watch } from './Watch';

const finishes = [
  ['Electric lime', '#cdfc48', 0],
  ['Glacier blue', '#75d4ff', 126],
  ['Ultra violet', '#bb9bff', 190],
  ['Rose quartz', '#ff96bd', 263],
  ['Solar orange', '#ff995b', -50],
  ['Sea glass', '#56ebc3', 79],
];
const faces = { Classic: Clock3, Orbit, Digital: Binary };
const faceKey = 'portfolio-dial';
function savedFace() {
  try {
    const value = localStorage.getItem(faceKey);
    if (Object.hasOwn(faces, value)) return value;
  } catch {
    /* Storage is optional. */
  }
  return 'Classic';
}
const key = 'portfolio-finish';

function savedFinish() {
  try {
    return Math.max(
      0,
      finishes.findIndex(([, hex]) => hex === localStorage.getItem(key)),
    );
  } catch {
    return 0;
  }
}

export default function WatchStudio() {
  const [face, setFace] = useState(savedFace);
  const [index, select] = useState(savedFinish);
  const [name, hex, hue] = finishes[index];
  const trigger = useRef(null);
  const dialog = useRef(null);
  const preview = useRef(null);
  const moving = useRef(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', hex);
    root.style.setProperty('--hue', hue + 'deg');
    root.toggleAttribute('data-tinted', index !== 0);
    try {
      localStorage.setItem(key, hex);
      localStorage.setItem(faceKey, face);
    } catch {
      // Private browsing can limit storage. The live theme still works.
    }
  }, [index, hex, hue, face]);

  function transition(open) {
    const panel = dialog.current;
    if (open) {
      panel.showModal();
      panel.querySelector('.flash').style.opacity = 0;
    }
    const finish = () => {
      if (!open) panel.close();
      moving.current = null;
    };
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !panel.animate
    ) {
      finish();
      return;
    }
    if (moving.current) {
      moving.current.onfinish = null;
      moving.current.cancel();
    }
    const from = trigger.current.getBoundingClientRect();
    const to = preview.current.getBoundingClientRect();
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    const timing = {
      duration: open ? 690 : 450,
      direction: open ? 'normal' : 'reverse',
      easing: open ? 'cubic-bezier(.2,.75,.2,1)' : 'cubic-bezier(.8,0,.8,.25)',
    };
    moving.current = preview.current.animate(
      [
        {
          transform: `translate(${x}px,${y}px) scale(${from.width / to.width})`,
        },
        { transform: 'none' },
      ],
      timing,
    );
    panel.querySelector('.finish-controls').animate(
      [
        { opacity: 0, transform: 'translateY(32px)' },
        { opacity: 1, transform: 'none' },
      ],
      timing,
    );
    for (const part of panel.querySelectorAll('.room-background, .return')) {
      part.animate({ opacity: [0, 1, 1] }, timing);
    }
    moving.current.onfinish = finish;
  }

  return (
    <>
      <Watch
        ref={trigger}
        face={face}
        aria-label="Customize watch and site colors"
        aria-haspopup="dialog"
        onClick={() => transition(true)}
      />
      <dialog
        className="watch-room"
        ref={dialog}
        aria-labelledby="studio-title"
        onCancel={(e) => {
          e.preventDefault();
          transition(false);
        }}
      >
        <div className="room-background" aria-hidden="true" />
        <div className="flash" aria-hidden="true" />
        <button className="return" onClick={() => transition(false)}>
          <ArrowLeft size={18} />
          Back to portfolio
        </button>
        <div className="display-watch">
          <Watch
            preview
            ref={preview}
            face={face}
            aria-label="Try next color"
            onClick={() => select((index + 1) % finishes.length)}
          />
        </div>
        <section className="finish-controls">
          <div className="edition" id="studio-title">
            Watch studio{' '}
            <span>
              0{index + 1} / 0{finishes.length}
            </span>
          </div>
          <h2 aria-live="polite">{name}</h2>
          <p>Pick a dial and a color for the whole portfolio.</p>
          <div className="finishes" role="group" aria-label="Colors">
            {finishes.map(([label, color], i) => (
              <button
                key={color}
                aria-label={label}
                title={label}
                aria-pressed={index === i}
                style={{ '--finish': color }}
                onClick={() => select(i)}
              >
                {index === i && <Check size={20} />}
              </button>
            ))}
          </div>
          <div className="dial-options" role="group" aria-label="Watch face">
            {Object.entries(faces).map(([label, Icon]) => (
              <button
                key={label}
                aria-pressed={face === label}
                onClick={() => setFace(label)}
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <div className="finish-actions">
            <button
              onClick={() =>
                select(
                  (index +
                    1 +
                    Math.floor(Math.random() * (finishes.length - 1))) %
                    finishes.length,
                )
              }
            >
              <Shuffle size={17} />
              Shuffle
            </button>
            <span>{hex.toUpperCase()}</span>
          </div>
        </section>
      </dialog>
    </>
  );
}
