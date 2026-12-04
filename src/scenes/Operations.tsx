import React from 'react';
import { Calendar, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import { OPERATOR_DATA } from '../data';
import { SceneTransition } from '../components/SceneTransition';

export const OperationsScene: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-16 py-24 md:py-28">
      {/* Background Year Stamp with Red Stroke */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 opacity-10">
        <span className="font-display text-[26vw] text-stroke-red leading-none">
          2024
        </span>
      </div>

      {/* Main Container: Full-Width Layout */}
      <SceneTransition className="relative z-20 w-full max-w-[1440px] flex flex-col items-center justify-center">
        {/* Section Header */}
        <div className="mb-4 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">
          04 — Field Operations
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#efe6d5] tracking-tight leading-[1.02] mb-4 text-center">
          Operations &amp;{' '}
          <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">
            Engagements
          </span>
        </h2>

        <p className="font-body text-sm md:text-base text-[#a7a9af] max-w-2xl mx-auto text-center leading-relaxed mb-10 md:mb-12">
          Documented adversarial emulation, critical infrastructure IoT vulnerability research, and
          systems engineering milestones.
        </p>

        {/* Full-Width 2-Column Operations Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 md:gap-6 w-full">
          {OPERATOR_DATA.operations.map((op, opIdx) => (
            <article key={op.id} className="relative group text-left h-full">
              <div className="h-full flex flex-col p-5 md:p-7 rounded-2xl bg-[#11131a] border border-white/[0.10] hover:border-[#efe6d5]/25 transition-colors duration-300 shadow-[0_18px_50px_rgba(0,0,0,0.24)]">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-4 mb-5 border-b border-white/[0.07]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#8e929b]">
                      {String(opIdx + 1).padStart(2, '0')} / {String(OPERATOR_DATA.operations.length).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-[rgba(255,42,75,0.15)] text-[var(--red)] font-mono text-[11px] font-bold tracking-wider border border-[rgba(255,42,75,0.25)]">
                      {op.badge}
                    </span>
                    <span className="font-mono text-xs text-[var(--mute)] flex items-center gap-1.5">
                      <Calendar size={12} className="text-[var(--red)]" />
                      {op.period}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-[var(--mute)] flex items-center gap-1.5">
                    <MapPin size={12} className="text-[var(--red)]" />
                    <span>{op.location}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl lg:text-[1.7rem] text-[var(--ink)] leading-tight tracking-[-0.02em]">
                  {op.role}
                </h3>
                <div className="font-mono text-xs sm:text-sm text-[var(--red)] font-bold mt-1 mb-3 flex items-center gap-1.5">
                  <ShieldCheck size={14} />
                  <span>{op.organization}</span>
                </div>

                <p className="font-body text-sm text-[#a7a9af] leading-relaxed mb-5">
                  {op.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2.5 mb-6">
                  {op.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-2.5 text-sm text-[#d3d3d7] leading-relaxed"
                    >
                      <ChevronRight size={13} className="text-[var(--red)] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-4 mt-auto border-t border-white/[0.08]">
                  {op.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.035] border border-white/[0.07] font-mono text-[10px] text-[#e2ded6] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </SceneTransition>
    </section>
  );
};
