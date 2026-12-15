import React, { memo } from 'react';

const calendar = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  day: '2-digit',
  month: 'short',
});
const pad = (n) => String(n).padStart(2, '0');

const Scale = memo(function Scale() {
  return (
    <g>
      <circle r="390" fill="#090a10" stroke="#35363b" strokeWidth="7" />
      <circle r="384" fill="var(--accent)" opacity=".045" />
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 6})`}
          d={i % 5 ? 'M0 -372v12' : 'M0 -372v30'}
          stroke={i % 5 ? '#777981' : 'var(--accent)'}
          strokeWidth={i % 5 ? 3 : 8}
        />
      ))}
    </g>
  );
});

export default function Dial({ face, now, seconds }) {
  const hour = Math.floor(seconds / 3600) % 24;
  const minute = Math.floor(seconds / 60) % 60;
  const second = seconds % 60;
  const date = calendar.format(now).toUpperCase();
  return (
    <g
      key={face}
      className="custom-dial"
      textAnchor="middle"
      fill="white"
      stroke="none"
    >
      <Scale />
      {face === 'Digital' ? (
        <>
          <circle r="315" fill="none" stroke="#ffffff22" strokeWidth="9" />
          <circle
            className="second-arc"
            r="315"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="9"
            strokeLinecap="round"
            pathLength="60"
            strokeDasharray={`${second} 60`}
            transform="rotate(-90)"
          />
          <text y="-116" fontSize="44" letterSpacing="5" fill="var(--accent)">
            {date}
          </text>
          <text
            y="62"
            fontSize="207"
            fontFamily="var(--sans)"
            fontWeight="650"
            letterSpacing="-12"
          >
            {pad(hour)}:{pad(minute)}
          </text>
          <text y="179" fontSize="50" letterSpacing="8">
            IST
          </text>
        </>
      ) : (
        <>
          {[12, 3, 6, 9].map((n, i) => (
            <text
              key={n}
              fontSize="47"
              x={[0, 300, 0, -300][i]}
              y={[-282, 16, 316, 16][i]}
            >
              {n}
            </text>
          ))}
          {[158, 248].map((r, i) => (
            <g
              key={r}
              transform={`rotate(${i ? (minute + second / 60) * 6 : (hour + minute / 60) * 30})`}
            >
              <circle r={r} fill="none" stroke="#ffffff42" strokeWidth="3" />
              <path
                d={`M0 -104V-${r}`}
                stroke={i ? 'white' : 'var(--accent)'}
                strokeWidth={i ? 7 : 13}
              />
              <circle
                cy={-r}
                r={i ? 17 : 29}
                fill={i ? 'white' : 'var(--accent)'}
              />
            </g>
          ))}
          <circle
            className="second-arc"
            transform={`rotate(${second * 6})`}
            cy="-332"
            r="10"
            fill="var(--accent)"
          />
          <text y="-16" fontSize="39" letterSpacing="5" fill="var(--accent)">
            {date.slice(0, 3)}
          </text>
          <text y="60" fontSize="82">
            {pad(new Date(seconds * 1000).getUTCDate())}
          </text>
        </>
      )}
    </g>
  );
}
