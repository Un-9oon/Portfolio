import React from 'react';

interface HexDecalProps {
  variant?: 'target' | 'corner' | 'crosshair' | 'bracket' | 'stream' | 'mitre';
  text?: string;
  className?: string;
  pulse?: boolean;
}

export const HexDecal: React.FC<HexDecalProps> = ({
  variant = 'crosshair',
  text,
  className = '',
  pulse = false,
}) => {
  switch (variant) {
    case 'target':
      return (
        <div className={`relative flex items-center justify-center w-8 h-8 pointer-events-none ${className}`}>
          <div className="absolute inset-0 border border-[var(--red)] border-dashed rounded-full animate-spin [animation-duration:12s] opacity-50" />
          <div className={`w-2 h-2 bg-[var(--red)] rounded-full ${pulse ? 'beacon-ping' : ''}`} />
          <div className="absolute w-full h-[1px] bg-[var(--red)] opacity-30" />
          <div className="absolute h-full w-[1px] bg-[var(--red)] opacity-30" />
        </div>
      );

    case 'crosshair':
      return (
        <div className={`relative w-4 h-4 pointer-events-none ${className}`}>
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[var(--red)] opacity-70" />
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[var(--red)] opacity-70" />
          <div className="absolute inset-[3px] border border-[var(--red)] opacity-50" />
        </div>
      );

    case 'bracket':
      return (
        <div className={`font-mono text-xs text-[var(--red)] tracking-widest pointer-events-none ${className}`}>
          <span className="text-[var(--mute)]">[</span>
          <span className="mx-1 text-[var(--red)] font-semibold">{text || '0x00'}</span>
          <span className="text-[var(--mute)]">]</span>
        </div>
      );

    case 'mitre':
      return (
        <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[rgba(255,42,75,0.3)] bg-[rgba(255,42,75,0.08)] font-mono text-[10px] tracking-wider text-[var(--ink)] ${className}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]" />
          <span className="text-[var(--red)] font-bold">MITRE</span>
          <span>{text}</span>
        </div>
      );

    case 'stream':
      return (
        <div className={`font-mono text-[9px] text-[var(--mute)] opacity-40 select-none overflow-hidden leading-tight ${className}`}>
          <div>7F 45 4C 46 02 01 01 00 .ELF....</div>
          <div>00 00 00 00 00 00 00 00 ........</div>
          <div>02 00 3E 00 01 00 00 00 ..&gt;.....</div>
          <div>80 06 40 00 00 00 00 00 ..@.....</div>
        </div>
      );

    case 'corner':
    default:
      return (
        <div className={`relative w-4 h-4 pointer-events-none ${className}`}>
          <div className="absolute top-0 left-0 w-2.5 h-[1.5px] bg-[var(--red)]" />
          <div className="absolute top-0 left-0 w-[1.5px] h-2.5 bg-[var(--red)]" />
        </div>
      );
  }
};
