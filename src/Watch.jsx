import React, { useState, useEffect, useId } from 'react';

import { Movement } from './Movement';
import Dial from './Dial';

const formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

function useClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);
  return now;
}

export function LocalTime() {
  const time = useClock();
  return (
    <strong>
      <i />
      {formatter.format(time)} IST
    </strong>
  );
}

export function Watch({ preview = false, face = 'Classic', ...props }) {
  const Element = props.href ? 'a' : 'button';
  const metal = useId();
  // The dial's pivot is at (489,734) in the original 1024 × 1536 image.
  const now = useClock();
  const seconds = Math.floor(now / 1000) + 19800;
  const minutes = seconds / 60;
  return (
    <Element
      type={props.href ? undefined : 'button'}
      className="timepiece"
      {...props}
    >
      <span className="watch-case">
        <span className="strap" />
        <img src="/watch.webp" fetchPriority="high" alt="" />
        {!preview && (
          <span className="mechanism">
            <Movement />
          </span>
        )}
      </span>
      <span className="watch-face">
        {!preview && <img className="face-crop" src="/watch.webp" alt="" />}
        <svg aria-hidden="true" viewBox="0 0 1024 1536">
          <defs>
            <linearGradient id={metal}>
              <stop stopColor="#85878b" />
              <stop offset=".5" stopColor="white" />
              <stop offset="1" stopColor="#b8babb" />
            </linearGradient>
          </defs>
          <g
            transform="translate(489 734)"
            stroke="#151517"
            strokeWidth="5"
            strokeLinejoin="round"
          >
            {face !== 'Classic' && (
              <Dial face={face} now={now} seconds={seconds} />
            )}
            <g display={face === 'Classic' ? undefined : 'none'}>
              <circle
                className="dial-tint"
                r="388"
                fill="var(--accent)"
                stroke="none"
              />
              <g transform={'rotate(' + ((minutes / 2) % 360) + ')'}>
                <path
                  fill={`url(#${metal})`}
                  d="M-22 35L-16 -213 0 -241 16 -213 22 35Z"
                />
                <path stroke="white" strokeWidth="13" d="M0 -66V-209" />
              </g>
              <g
                className="minutes"
                transform={'rotate(' + ((minutes * 6) % 360) + ')'}
              >
                <path
                  fill={`url(#${metal})`}
                  d="M-16 43L-12 -310 0 -345 12 -310 16 43Z"
                />
                <path stroke="white" strokeWidth="10" d="M0 -75V-300" />
              </g>
              <g
                className="seconds"
                transform={'rotate(' + (seconds % 60) * 6 + ')'}
              >
                <path stroke="var(--accent)" strokeWidth="6" d="M0 92V-388" />
                <rect
                  x="-9"
                  y="72"
                  width="18"
                  height="55"
                  fill="var(--accent)"
                  stroke="none"
                />
              </g>
              <circle r="21" fill={`url(#${metal})`} />
              <circle r="9" fill="var(--accent)" stroke="none" />
            </g>
          </g>
        </svg>
      </span>
      {!preview && (
        <span className="watch-rim">
          <img className="rim" src="/watch.webp" alt="" />
        </span>
      )}
      {!preview && !props.href && <span className="customize">Customize</span>}
    </Element>
  );
}
