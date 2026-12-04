import React, { useEffect, useState } from 'react';

interface OdometerProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export const Odometer: React.FC<OdometerProps> = ({
  value,
  suffix = '',
  prefix = '',
  duration = 1400,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState<number>(0);
  const [glitchHex, setGlitchHex] = useState<string>('0x00');

  useEffect(() => {
    let startTimestamp: number | null = null;
    let frameId: number;

    const hexChars = '0123456789ABCDEF';

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(ease * value);

      setDisplayValue(current);

      if (progress < 0.8) {
        const randomHex =
          '0x' +
          hexChars[Math.floor(Math.random() * hexChars.length)] +
          hexChars[Math.floor(Math.random() * hexChars.length)];
        setGlitchHex(randomHex);
      } else {
        setGlitchHex(`0x${value.toString(16).toUpperCase().padStart(2, '0')}`);
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value, duration]);

  const formattedDigits = displayValue < 10 ? `0${displayValue}` : `${displayValue}`;

  return (
    <div className={`inline-flex flex-col ${className}`}>
      <div className="flex items-baseline gap-0.5">
        {prefix && <span className="font-mono text-xl text-[var(--red)]">{prefix}</span>}
        <span className="font-display tracking-tight text-5xl md:text-6xl text-[var(--ink)]">
          {formattedDigits}
        </span>
        {suffix && (
          <span className="font-display text-3xl md:text-4xl text-[var(--red)] ml-0.5">
            {suffix}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--mute)] mt-1 tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
        <span>ADDR_REF:</span>
        <span className="text-[var(--ink)] opacity-80">{glitchHex}</span>
      </div>
    </div>
  );
};
