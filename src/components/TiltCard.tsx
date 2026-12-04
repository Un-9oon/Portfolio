import React from 'react';
import { useMouseTilt } from '../engine/hooks';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  highlight?: boolean;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 8,
  highlight = false,
}) => {
  const { ref, rotateX, rotateY, glareX, glareY } = useMouseTilt<HTMLDivElement>(maxTilt);

  return (
    <div
      ref={ref}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
      className={`relative group ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`,
          transition: 'transform 0.18s cubic-bezier(0.2, 0, 0, 1)',
        }}
        className={`relative w-full h-full rounded-2xl bg-[var(--surface)]/90 border ${
          highlight ? 'border-white/15' : 'border-white/[0.08]'
        } backdrop-blur-md p-6 md:p-7 overflow-hidden shadow-2xl transition-colors duration-300 group-hover:border-[#efe6d5]/30`}
      >
        {/* Subtle Warm Glare Spotlight */}
        <div
          style={{
            background: `radial-gradient(circle 280px at ${glareX}% ${glareY}%, rgba(239, 230, 213, 0.07), transparent 70%)`,
          }}
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        />

        {/* Content */}
        <div className="relative z-20 h-full">{children}</div>
      </div>
    </div>
  );
};
