import { motion } from 'motion/react';
import { BalloonData, BALLOON_PALETTES } from '../types';

interface BalloonProps {
  data: BalloonData;
  key?: string;
}

export default function Balloon({ data }: BalloonProps) {
  const palette = BALLOON_PALETTES[data.colorIndex] || BALLOON_PALETTES[0];
  
  // Custom unique gradient ID to prevent collisions
  const gradId = `balloon-grad-${data.id}`;

  return (
    <motion.div
      id={`balloon-${data.id}`}
      style={{
        position: 'absolute',
        left: `${data.left}%`,
        bottom: '-120px', // start below the screen
        width: '44px',
        height: '110px',
        zIndex: 10,
        pointerEvents: 'none',
      }}
      initial={{ y: 50, x: 0, rotate: data.rotation }}
      animate={{
        y: '-115vh',
        x: [0, data.sway, -data.sway, 0],
        rotate: [data.rotation, data.rotation + 8, data.rotation - 8, data.rotation],
      }}
      transition={{
        y: {
          duration: data.speed,
          ease: 'easeOut',
          delay: data.delay,
        },
        x: {
          duration: data.speed / 1.5,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'reverse' as const,
          delay: data.delay,
        },
        rotate: {
          duration: data.speed / 2,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'reverse' as const,
          delay: data.delay,
        },
      }}
    >
      <svg 
        viewBox="0 0 30 75" 
        className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Real 3D Radial high-contrast gradient */}
          <radialGradient id={gradId} cx="35%" cy="30%" r="65%" fx="35%" fy="30%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="35%" stopColor={palette.main} />
            <stop offset="100%" stopColor={palette.dark} />
          </radialGradient>
        </defs>

        {/* Balloon Main Base String Shadow */}
        <path 
          d="M15 32 Q13 45 17 55 T15 72" 
          stroke="#94a3b8" 
          strokeWidth="1.2" 
          strokeLinecap="round" 
          strokeDasharray="1 1"
          opacity="0.8"
        />
        {/* Soft elastic lead string */}
        <path 
          d="M15 32 Q14 42 16 52 T15 70" 
          stroke="#cbd5e1" 
          strokeWidth="1" 
          strokeLinecap="round" 
        />

        {/* Small triangular tied knot at the neck */}
        <path 
          d="M13.5 29 L16.5 29 L15 32 Z" 
          fill={palette.dark} 
        />

        {/* Balloon Body Egg-shape */}
        <ellipse 
          cx="15" 
          cy="16" 
          rx="12.5" 
          ry="15.5" 
          fill={`url(#${gradId})`} 
        />

        {/* Sleek interior reflection gleam for glossy finish */}
        <path 
          d="M9 10 Q11 6 15 7" 
          stroke="#ffffff" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          opacity="0.5" 
        />
      </svg>
    </motion.div>
  );
}
