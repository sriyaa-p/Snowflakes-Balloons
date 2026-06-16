import { motion } from 'motion/react';
import { EffectParticle } from '../types';

interface BalloonEffectProps {
  particles: EffectParticle[];
  key?: string;
}

export default function BalloonEffect({ particles }: BalloonEffectProps) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          initial={{
            x: `${p.x}vw`,
            y: '105vh',
            opacity: 0,
            rotate: p.rotation * 16 - 8,
          }}
          animate={{
            y: '-20vh',
            /* Gentle sways to create a realistic lightweight Helium floatation aesthetic */
            x: [
              `${p.x}vw`,
              `${Math.min(100, Math.max(0, p.x + p.sway))}vw`,
              `${Math.min(100, Math.max(0, p.x - p.sway))}vw`,
              `${Math.min(100, Math.max(0, p.x + p.sway / 2))}vw`,
              `${Math.min(100, Math.max(0, p.x))}vw`
            ],
            opacity: [0, 0.95, 0.95, 0.8, 0],
            rotate: [p.rotation * 16 - 8, -p.rotation * 16 + 8, p.rotation * 16 - 8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeOut",
          }}
          style={{
            width: p.size,
            height: p.size * 1.35, // Oval proportions
          }}
        >
          <svg
            viewBox="0 0 100 135"
            className="w-full h-full filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.14)]"
          >
            <defs>
              <radialGradient id={`balloon-grad-${p.id}`} cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="30%" stopColor={p.color || '#3b82f6'} />
                <stop offset="100%" stopColor={getDarkenedColor(p.color || '#3b82f6')} />
              </radialGradient>
            </defs>
            {/* Main Balloon Sphere */}
            <path
              d="M50 10 C22 10, 10 42, 10 62 C10 82, 28 98, 50 98 C72 98, 90 82, 90 62 C90 42, 78 10, 50 10 Z"
              fill={`url(#balloon-grad-${p.id})`}
            />
            {/* Knot triangle at bottom */}
            <polygon
              points="45,98 55,98 50,105"
              fill={getDarkenedColor(p.color || '#3b82f6')}
            />
            {/* Hanging Thread string styling */}
            <path
              d="M50 105 Q52 115, 47 122 T50 132"
              fill="none"
              stroke="#475569"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Elegant 3D shine reflection cap */}
            <ellipse
              cx="32"
              cy="34"
              rx="7"
              ry="4"
              fill="#ffffff"
              opacity="0.55"
              transform="rotate(-15 32 34)"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// Maps professional corporate presets to darker shade values for gradient depth
function getDarkenedColor(color: string): string {
  const catalog: Record<string, string> = {
    '#3b82f6': '#1d4ed8', // Royal Indigo Blue
    '#0ea5e9': '#0369a1', // Slate Sky Blue
    '#10b981': '#047857', // Forest Emerald
    '#ef4444': '#b91c1c', // Crimson Burgundy
    '#f59e0b': '#b45309', // Classic Amber
    '#8b5cf6': '#5b21b6', // Deep Amethyst Slate
    '#ec4899': '#be185d', // Warm Editorial Rose
    '#4b5563': '#1f2937', // Polished Graphite Gray
  };
  return catalog[color] || '#111827';
}
