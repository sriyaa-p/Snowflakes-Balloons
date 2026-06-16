import { motion } from 'motion/react';
import { EffectParticle } from '../types';

interface SnowEffectProps {
  particles: EffectParticle[];
  key?: string;
}

export default function SnowEffect({ particles }: SnowEffectProps) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          initial={{
            x: `${p.x}vw`,
            y: '-10vh',
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: '110vh',
            /* 
              Generate horizontal swaying movement using keyframes.
              This mimics real air currents gently shifting the snowflakes.
            */
            x: [
              `${p.x}vw`, 
              `${Math.min(100, Math.max(0, p.x + p.sway))}vw`, 
              `${Math.min(100, Math.max(0, p.x - p.sway))}vw`, 
              `${Math.min(100, Math.max(0, p.x + p.sway / 2))}vw`,
              `${Math.min(100, Math.max(0, p.x))}vw`
            ],
            opacity: [0, 0.9, 0.9, 0.4, 0],
            rotate: p.rotation * 720,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "linear",
          }}
          style={{ 
            width: p.size, 
            height: p.size,
          }}
        >
          {/* Complex multipoint elegant snowflake SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-full h-full text-slate-400/85 filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]"
          >
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
            <line x1="4.93" y1="19.07" x2="19.07" y2="4.93" />
            {/* Snowflake crystals */}
            <path d="M12 5l2.5 2.5M12 5l-2.5 2.5M12 19l2.5-2.5M12 19l-2.5-2.5" />
            <path d="M5 12l2.5 2.5M5 12l2.5-2.5M19 12l-2.5 2.5M19 12l-2.5-2.5" />
            <path d="M7.5 7.5L10 8M7.5 7.5L8 10M16.5 16.5l-2.5-0.5M16.5 16.5l-0.5-2.5" />
            <path d="M16.5 7.5L14 8M16.5 7.5L16 10M7.5 16.5l2.5-0.5M7.5 16.5l0.5-2.5" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
