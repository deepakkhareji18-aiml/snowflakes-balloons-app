import { motion } from 'motion/react';
import { Snowflake as SnowflakeIcon } from 'lucide-react';
import { SnowflakeData } from '../types';

interface SnowflakeProps {
  data: SnowflakeData;
  key?: string;
}

export default function Snowflake({ data }: SnowflakeProps) {
  return (
    <motion.div
      id={`snowflake-${data.id}`}
      style={{
        position: 'absolute',
        left: `${data.left}%`,
        top: '-40px',
        width: `${data.size}px`,
        height: `${data.size}px`,
        opacity: data.opacity,
        zIndex: 10,
        pointerEvents: 'none',
      }}
      initial={{ y: -50, x: 0, rotate: 0 }}
      animate={{
        y: '105vh',
        x: [0, data.sway, -data.sway, 0],
        rotate: 360,
      }}
      transition={{
        y: {
          duration: data.speed,
          ease: 'linear',
          delay: data.delay,
        },
        x: {
          duration: data.speed / 2,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'reverse' as const,
          delay: data.delay,
        },
        rotate: {
          duration: data.speed * 1.5,
          ease: 'linear',
          repeat: Infinity,
          delay: data.delay,
        },
      }}
    >
      <SnowflakeIcon 
        size={data.size} 
        className="text-sky-200/90 drop-shadow-[0_2px_8px_rgba(186,230,253,0.4)]" 
      />
    </motion.div>
  );
}
