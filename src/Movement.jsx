import React, { memo, useId } from 'react';

function Gear({ x = 0, y = 0, r = 90, metal, reverse = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <g
        className={reverse ? 'pinion reverse' : 'pinion'}
        fill="none"
        stroke={metal}
      >
        <circle
          r="90"
          strokeWidth="18"
          strokeDasharray="12 8"
          pathLength="400"
        />
        <circle r="79" strokeWidth="12" />
        {[0, 60, 120].map((angle) => (
          <path
            key={angle}
            d="M-76 0H76"
            strokeWidth="8"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="22" strokeWidth="9" fill="#121216" />
        <circle r="9" fill="var(--accent)" stroke="none" />
      </g>
    </g>
  );
}

// All pieces use the original watch artwork's dial centre and scale.
export const Movement = memo(function Movement({ part = 'movement' }) {
  const id = useId();
  const metal = `url(#${id})`;
  return (
    <svg viewBox="0 0 1024 1536" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".8" y2="1">
          {['#55545a', '#fff', '#77767a', '#ececeb', '#636466', '#f6f6f8'].map(
            (color, i) => (
              <stop key={color} offset={i / 5} stopColor={color} />
            ),
          )}
        </linearGradient>
      </defs>
      <g transform="translate(489 734)">
        {part === 'gear' ? (
          <Gear r={420} metal={metal} />
        ) : part === 'hands' ? (
          <g className="pinion" strokeLinecap="round">
            <path
              d="M-185 -162L0 0 240 -247"
              fill="none"
              stroke={metal}
              strokeWidth="38"
            />
            <path
              d="M-70 -120L195 336"
              stroke="var(--accent)"
              strokeWidth="13"
            />
            <circle r="37" fill={metal} />
            <circle r="16" fill="var(--accent)" />
          </g>
        ) : (
          <>
            <circle r="481" fill="#18181c" stroke="#55565a" strokeWidth="9" />
            <circle r="449" fill="#0a0b0e" stroke={metal} strokeWidth="28" />
            <circle
              r="414"
              fill="none"
              stroke="#98999b"
              strokeWidth="14"
              strokeDasharray="3 10"
            />
            <Gear x={-142} y={-98} r={210} metal={metal} />
            <Gear x={180} y={-87} r={137} reverse metal={metal} />
            <Gear x={49} y={194} r={164} reverse metal={metal} />
            <Gear x={101} y={-287} r={91} metal={metal} />
            <Gear x={-215} y={197} r={101} metal={metal} />
            <path
              d="M-394 -201 Q-195 -400 110 -382 L129 -269 Q-78 -330 -111 -98 Q-146 -35 -201 -108 L-242 -212Z"
              fill={metal}
            />
            <path
              d="M-362 267 Q-325 369 14 445 L87 224 Q117 151 38 152Z"
              fill={metal}
            />
            {[
              [49, 194],
              [-142, -98],
              [-296, -250],
              [-221, 309],
              [101, -323],
            ].map(([x, y]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r="23" fill="#202126" stroke="#aaa" strokeWidth="5" />
                <path
                  d="M-12 12L12 -12"
                  stroke="var(--accent)"
                  strokeWidth="6"
                />
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
});

export function Part({ name }) {
  return (
    <span aria-hidden="true" className={`chapter-part ${name}`}>
      {name === 'bezel' || name === 'dial' ? (
        <img
          src="/watch.webp"
          alt=""
          className={name === 'bezel' ? 'rim' : 'face-crop'}
        />
      ) : (
        <Movement part={name} />
      )}
    </span>
  );
}
