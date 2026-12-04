import React, { useEffect, useRef, useState } from 'react';
import { frameManager } from '../engine/frames';

interface StageProps {
  frameIndex: number;
  className?: string;
  isMobile?: boolean;
}

export const Stage: React.FC<StageProps> = ({ frameIndex, className = '', isMobile = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    frameManager.init().then(() => {
      setReady(true);
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = frameManager.getImage(frameIndex);
    if (!img || !img.complete) {
      // If requested frame isn't loaded yet, try to find nearest loaded frame
      let fallbackImg: HTMLImageElement | undefined;
      for (let offset = 1; offset < 10; offset++) {
        fallbackImg = frameManager.getImage(frameIndex - offset) || frameManager.getImage(frameIndex + offset);
        if (fallbackImg && fallbackImg.complete) break;
      }
      if (fallbackImg && fallbackImg.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(fallbackImg, 0, 0, canvas.width, canvas.height);
      }
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }, [frameIndex, ready]);

  const width = isMobile ? 480 : 960;
  const height = isMobile ? 270 : 540;

  return (
    <div
      className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Subtle Operator Backlight / Halo */}
      <div
        className="absolute w-[480px] h-[480px] md:w-[760px] md:h-[760px] rounded-full pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(239, 230, 213, 0.22) 0%, rgba(11, 11, 14, 0) 70%)',
          transform: 'translateZ(-20px)',
        }}
      />

      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="h-[72vh] sm:h-[78vh] lg:h-[82vh] w-auto max-w-none object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] filter contrast-[1.06]"
        style={{
          transform: 'translateZ(0px)',
        }}
      />
    </div>
  );
};
