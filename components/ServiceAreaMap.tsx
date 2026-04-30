'use client';

import { motion } from 'framer-motion';

const locations = [
  { name: 'Georgetown', x: 50, y: 15 },
  { name: 'Cedar Park', x: 35, y: 30 },
  { name: 'Round Rock', x: 55, y: 35 },
  { name: 'Pflugerville', x: 58, y: 45 },
  { name: 'Manor', x: 70, y: 55 },
  { name: 'Austin (Core)', x: 45, y: 60, highlight: true },
  { name: 'Bee Cave', x: 25, y: 65 },
  { name: 'Del Valle', x: 65, y: 75 },
  { name: 'Bastrop', x: 85, y: 80 },
  { name: 'Buda', x: 45, y: 85 },
  { name: 'Kyle', x: 40, y: 95 },
];

export default function ServiceAreaMap() {
  return (
    <div
      style={{
        width: '100%',
        height: '180px',
        background: 'var(--charcoal)',
        border: '1px solid rgba(196,142,52,0.15)',
        borderRadius: '4px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '1.25rem',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage:
            'radial-gradient(circle at center, rgba(168,88,40,0.1) 0%, transparent 60%)',
        }}
      />
      <svg
        viewBox="0 0 100 110"
        style={{ width: '100%', height: '100%', padding: '10px' }}
      >
        {/* Connection lines to visualize range */}
        {locations.map((loc, i) => (
          <line
            key={`line-${loc.name}`}
            x1="45"
            y1="60"
            x2={Math.max(10, Math.min(90, loc.x))}
            y2={Math.max(10, Math.min(100, loc.y))}
            stroke="rgba(196,142,52,0.15)"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
        ))}

        {locations.map((loc) => (
          <g key={loc.name}>
            <motion.circle
              cx={loc.x}
              cy={loc.y}
              r={loc.highlight ? 4 : 2}
              fill="var(--ember-amber)"
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={
                loc.highlight
                  ? { scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }
                  : { opacity: 0.8 }
              }
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <text
              x={loc.x + (loc.x > 50 ? -4 : 6)}
              y={loc.y + 1}
              fill="var(--ash)"
              fontSize="4.5"
              fontFamily="var(--font-mono)"
              textAnchor={loc.x > 50 ? 'end' : 'start'}
              style={{ pointerEvents: 'none' }}
            >
              {loc.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
