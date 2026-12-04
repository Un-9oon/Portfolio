import React, { useEffect, useRef, useState } from 'react';
import { Target } from 'lucide-react';
import { OPERATOR_DATA } from '../data';
import { SceneTransition } from '../components/SceneTransition';

export const ArsenalScene: React.FC = () => {
  const [rotation, setRotation] = useState<number>(0);
  const [skillOffsets, setSkillOffsets] = useState<Record<number, { theta: number; phi: number }>>({});
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef<{ pointerId: number; skillIndex: number; startX: number; startY: number; grabX: number; grabY: number; baseTheta: number; basePhi: number } | null>(null);
  useEffect(() => {
    const interval = window.setInterval(() => {
      setRotation((prev) => (prev + 0.18) % 360);
    }, 30);
    return () => window.clearInterval(interval);
  }, []);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>, skillIndex: number) => {
    event.stopPropagation();
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const cardRect = event.currentTarget.getBoundingClientRect();
    const basePhi = Math.acos(1 - (2 * (skillIndex + 0.5)) / skills.length);
    dragState.current = {
      pointerId: event.pointerId,
      skillIndex,
      startX: event.clientX,
      startY: event.clientY,
      grabX: event.clientX - (cardRect.left + cardRect.width / 2),
      grabY: event.clientY - (cardRect.top + cardRect.height / 2),
      baseTheta: Math.PI * (1 + Math.sqrt(5)) * (skillIndex + 0.5),
      basePhi,
    };
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 3) return;
    const bounds = orbitRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - drag.grabX - (bounds.left + bounds.width / 2)) / 250;
    const y = (event.clientY - drag.grabY - (bounds.top + bounds.height / 2)) / (250 * 0.72);
    const distance = Math.hypot(x, y);
    const scaleToSurface = distance > 1 ? 1 / distance : 1;
    const surfaceX = x * scaleToSurface;
    const surfaceY = y * scaleToSurface;
    const depth = Math.sqrt(Math.max(0, 1 - surfaceX * surfaceX - surfaceY * surfaceY));
    const theta = Math.atan2(depth, surfaceX);
    const phi = Math.acos(Math.max(-1, Math.min(1, surfaceY)));
    const thetaOffset = theta - drag.baseTheta - (rotation * Math.PI) / 180;
    setSkillOffsets((previous) => ({
      ...previous,
      [drag.skillIndex]: { theta: thetaOffset, phi: phi - drag.basePhi },
    }));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (dragState.current?.pointerId !== event.pointerId) return;
    dragState.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const skills = OPERATOR_DATA.orbitSkills;
  const count = skills.length;

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-16 py-24 md:py-28 overflow-hidden">
      {/* Title Header with generous top clearance */}
      <SceneTransition className="relative z-20 w-full text-center mb-6">
        <div className="mb-3 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">
          06 — Skills &amp; Capabilities
        </div>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#efe6d5] tracking-tight">
          Arsenal &amp;{' '}
          <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">
            Capabilities
          </span>
        </h2>
        <p className="font-body text-sm md:text-base text-[#8e929b] mt-3 max-w-2xl mx-auto leading-relaxed">
          Capabilities across security operations, software development, research, and offensive security.
        </p>
      </SceneTransition>

      <div
        ref={orbitRef}
        className="relative my-10 w-full h-[360px] md:h-[440px] flex items-center justify-center pointer-events-none select-none"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
        aria-label="Floating skills and capabilities. Drag a card to move it around the orbit."
      >
        <div className="absolute pointer-events-none w-32 h-32 rounded-full border border-[var(--red)] border-dashed animate-spin [animation-duration:20s] opacity-35" />
        <div className="absolute pointer-events-none w-64 h-64 rounded-full border border-[rgba(255,42,75,0.18)] opacity-40" />
        <div className="absolute pointer-events-none w-[440px] h-[440px] rounded-full border border-[rgba(255,42,75,0.08)] opacity-30" />
        {skills.map((skill, i) => {
          const basePhi = Math.acos(1 - (2 * (i + 0.5)) / count);
          const offset = skillOffsets[i] || { theta: 0, phi: 0 };
          const phi = Math.max(0.12, Math.min(Math.PI - 0.12, basePhi + offset.phi));
          const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5) + (rotation * Math.PI) / 180 + offset.theta;
          const radius = 250;
          const x = radius * Math.sin(phi) * Math.cos(theta);
          const y = radius * Math.cos(phi) * 0.72;
          const z = radius * Math.sin(phi) * Math.sin(theta);
          const isFront = z > -15;
          const scale = (z + radius * 1.5) / (radius * 2.4);
          const opacity = isFront ? Math.min(1, 0.45 + (z / radius) * 0.55) : 0.22;
          return (
            <div
              key={skill.name}
              style={{ transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`, opacity, zIndex: Math.round(z + radius) }}
              onPointerDown={(event) => startDrag(event, i)}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={`absolute max-w-[260px] cursor-grab active:cursor-grabbing touch-pan-y transition-transform duration-75 pointer-events-auto ${isFront
                ? 'px-4 py-2 rounded-full bg-[rgba(15,18,29,0.92)] border border-[var(--red)] text-white shadow-[0_0_20px_rgba(255,42,75,0.45)]'
                : 'px-3 py-1.5 rounded-full bg-[#0a0d16]/80 border border-[rgba(255,255,255,0.08)] text-[var(--mute)]'}`}
            >
              <div className="flex items-center justify-center gap-2 font-mono text-xs text-center leading-snug">
                {isFront && <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)] animate-ping shrink-0" />}
                <span className="font-semibold">{skill.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* MITRE ATT&CK Matrix Table Card */}
      <div className="relative z-20 max-w-5xl mx-auto w-full mb-10 p-6 md:p-8 rounded-xl bg-[#090d18]/90 border border-[rgba(255,42,75,0.25)] backdrop-blur-md shadow-2xl">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[rgba(255,42,75,0.15)] font-mono text-xs">
          <div className="text-[var(--ink)] font-bold flex items-center gap-2">
            <Target size={14} className="text-[var(--red)]" />
            <span>MITRE ATT&CK TACTICAL MAPPING</span>
          </div>
          <div className="text-[var(--mute)]">8 MAPPED TACTICS</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {OPERATOR_DATA.mitreMatrix.map((tactic) => (
            <div
              key={tactic.id}
              className="p-3.5 rounded-lg bg-[#060810] border border-[rgba(255,42,75,0.15)] hover:border-[var(--red)] transition-colors group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs text-[var(--red)] font-bold tracking-wider">
                  {tactic.id}
                </span>
                <span className="font-mono text-[9px] text-[var(--mute)] tracking-wider uppercase">
                  {tactic.tactic}
                </span>
              </div>
              <div className="font-mono text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors">
                {tactic.name}
              </div>
              <div className="font-mono text-[10px] text-[var(--mute)] mt-1 truncate">
                {tactic.tool}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
