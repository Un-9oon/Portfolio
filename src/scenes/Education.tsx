import React from 'react';
import { Calendar, MapPin, GraduationCap } from 'lucide-react';
import { OPERATOR_DATA } from '../data';
import { SceneTransition } from '../components/SceneTransition';

export const EducationScene: React.FC = () => (
  <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-16 py-24 md:py-28">
    <SceneTransition className="relative z-20 w-full max-w-6xl">
      <header className="text-center mb-10 md:mb-14">
        <div className="mb-4 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">05 — Academic Record</div>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#efe6d5] tracking-tight">
          Education <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">Background</span>
        </h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {OPERATOR_DATA.education.map((item) => (
          <article key={item.id} className="min-w-0 flex flex-col rounded-2xl bg-[#11131a] border border-white/[0.10] p-5 md:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.24)]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/[0.07]">
              <span className="px-2.5 py-1 rounded bg-[rgba(255,42,75,0.15)] text-[var(--red)] font-mono text-[10px] font-bold tracking-wider border border-[rgba(255,42,75,0.25)]">{item.badge}</span>
              <span className="font-mono text-xs text-[var(--mute)] flex items-center gap-1.5"><Calendar size={12} className="text-[var(--red)]" />{item.period}</span>
            </div>
            <h3 className="min-w-0 font-display text-lg sm:text-xl lg:text-2xl text-[var(--ink)] leading-tight [overflow-wrap:anywhere]">{item.role}</h3>
            <div className="font-mono text-sm text-[var(--red)] font-bold mt-2 mb-4 flex items-start gap-2 [overflow-wrap:anywhere]"><GraduationCap size={15} className="shrink-0 mt-0.5" /><span>{item.organization}</span></div>
            <p className="font-body text-sm text-[#a7a9af] leading-relaxed">{item.description}</p>
            <div className="mt-auto pt-5 flex items-center gap-2 font-mono text-[10px] text-[var(--mute)]"><MapPin size={12} className="text-[var(--red)]" />{item.location}</div>
          </article>
        ))}
      </div>
    </SceneTransition>
  </section>
);
