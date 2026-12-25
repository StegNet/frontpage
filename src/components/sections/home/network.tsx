import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

// The drawing: dots at these points of a 600 by 480 canvas, joined by lines.
// `hub` dots are larger and have a soft halo.
const nodes = [
  { x: 70, y: 96 },
  { x: 182, y: 44 },
  { x: 300, y: 92, hub: true },
  { x: 428, y: 40 },
  { x: 540, y: 112 },
  { x: 124, y: 214, hub: true },
  { x: 250, y: 196 },
  { x: 382, y: 176 },
  { x: 494, y: 246, hub: true },
  { x: 76, y: 338 },
  { x: 212, y: 318 },
  { x: 338, y: 296, hub: true },
  { x: 452, y: 362 },
  { x: 556, y: 318 },
  { x: 160, y: 432 },
  { x: 306, y: 418 },
  { x: 424, y: 448 },
];

// Pairs of node numbers. `pulse` lines carry a light that travels along them.
const links: { from: number; to: number; pulse?: boolean }[] = [
  { from: 0, to: 1 },
  { from: 1, to: 2, pulse: true },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 0, to: 5 },
  { from: 2, to: 6 },
  { from: 2, to: 7, pulse: true },
  { from: 3, to: 7 },
  { from: 4, to: 8 },
  { from: 5, to: 6, pulse: true },
  { from: 7, to: 8 },
  { from: 5, to: 9 },
  { from: 5, to: 10 },
  { from: 6, to: 11 },
  { from: 7, to: 11, pulse: true },
  { from: 8, to: 12 },
  { from: 8, to: 13 },
  { from: 10, to: 11 },
  { from: 11, to: 12, pulse: true },
  { from: 9, to: 14 },
  { from: 10, to: 14 },
  { from: 11, to: 15, pulse: true },
  { from: 12, to: 16 },
  { from: 15, to: 16 },
];

// The share of its line that a light covers.
const LIGHT_FRACTION = 0.12;

/**
 * The network behind the home page's title: dots joined by thin lines, in the
 * site's amber and pink. Decorative. It needs a `relative` parent that clips
 * sideways overflow; `className` places and sizes it.
 */
export function Network({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 480"
      fill="none"
      className={cn(
        // The mask fades the drawing out towards its edges, so it has no frame
        // and thins out behind the text.
        'pointer-events-none absolute -z-10 [mask-image:radial-gradient(closest-side,black_35%,transparent)]',
        className,
      )}
    >
      <defs>
        <linearGradient id="network-colours" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-glow-warm)" />
          <stop offset="1" stopColor="var(--color-glow-pink)" />
        </linearGradient>
      </defs>

      <g stroke="url(#network-colours)" strokeWidth="1.25" strokeOpacity="0.55">
        {links.map(({ from, to }) => (
          <line
            key={`${from}-${to}`}
            x1={nodes[from].x}
            y1={nodes[from].y}
            x2={nodes[to].x}
            y2={nodes[to].y}
          />
        ))}
      </g>

      {/* The travelling lights. Each is a short piece of its line, moved along
          it with a transform. Browsers can animate transform and opacity
          off the main thread; animating the dash offset instead kept it about
          a tenth busy on a slow phone. */}
      <g stroke="url(#network-colours)" strokeWidth="2.5" strokeLinecap="round">
        {links
          .filter((link) => link.pulse)
          .map(({ from, to }, i) => {
            const start = nodes[from];
            const dx = nodes[to].x - start.x;
            const dy = nodes[to].y - start.y;
            return (
              <line
                key={`${from}-${to}`}
                x1={start.x}
                y1={start.y}
                x2={start.x + dx * LIGHT_FRACTION}
                y2={start.y + dy * LIGHT_FRACTION}
                className="network-pulse"
                style={
                  {
                    // How far the light travels to reach the other end.
                    '--dx': `${dx * (1 - LIGHT_FRACTION)}px`,
                    '--dy': `${dy * (1 - LIGHT_FRACTION)}px`,
                    // Different starts and speeds, so the lights don't move in step.
                    animationDelay: `${i * 1.7}s`,
                    animationDuration: `${7 + (i % 3) * 2}s`,
                  } as CSSProperties
                }
              />
            );
          })}
      </g>

      <g fill="url(#network-colours)">
        {nodes.map(({ x, y, hub }) => (
          <g key={`${x}-${y}`}>
            {hub && <circle cx={x} cy={y} r="14" fillOpacity="0.18" />}
            <circle cx={x} cy={y} r={hub ? 5 : 3} />
          </g>
        ))}
      </g>
    </svg>
  );
}
