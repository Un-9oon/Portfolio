import React from 'react';
import { ShieldCheck, Radar, Terminal, Activity } from 'lucide-react';
import { OPERATOR_DATA } from '../data';
import { TiltCard } from '../components/TiltCard';
import { Odometer } from '../components/Odometer';
import { HexDecal } from '../components/HexDecal';
import { SceneTransition } from '../components/SceneTransition';

interface AboutSceneProps {
  progress: number;
}

export const AboutScene: React.FC<AboutSceneProps> = ({ progress }) => {
  // Smooth word reveal calculation based on scroll progression (fully revealed by About center)
  const sceneProgress = Math.max(0, Math.min(1, (progress - 0.06) / 0.11));
  const words = OPERATOR_DATA.manifesto;
  const revealedCount = Math.floor(sceneProgress * (words.length + 3));

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-16 py-24 md:py-28 overflow-hidden">
      {/* Subtle tactical ambient background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <div className="radar-sweep opacity-15" />
        <div className="radar-ring w-[380px] h-[380px] opacity-25" />
        <div className="radar-ring w-[680px] h-[680px] opacity-15" />
      </div>

      {/* Main Content: Full-Width Editorial Chassis */}
      <SceneTransition className="relative z-20 w-full flex flex-col items-center text-center justify-center">
        {/* Section Lead Indicator */}
        <div className="mb-5 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">
          02 — Threat Actor Profile
        </div>

        {/* Crisp Section Heading with Editorial Serif Contrast */}
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#efe6d5] tracking-tight leading-[1.02] mb-6 text-center">
          Security Assumptions <br />
          <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">
            Tested at Depth
          </span>
        </h2>

        {/* Elegant Editorial Manifesto Statement */}
        <div className="my-8 max-w-5xl mx-auto px-4">
          <p className="font-body text-xl sm:text-2xl md:text-[26px] font-light text-[#d4d4d8] leading-relaxed tracking-normal text-center">
            {words.map((word, idx) => {
              const isRevealed = idx <= revealedCount;
              const isAccent =
                word.includes('Firewalls') ||
                word.includes('EDRs') ||
                word.includes('APC') ||
                word.includes('kernel') ||
                word.includes('shadows') ||
                word.includes('resilience');

              return (
                <React.Fragment key={idx}>
                  <span
                    className={`inline-block transition-all duration-300 ${
                      isRevealed
                        ? isAccent
                          ? 'text-[var(--red)] font-semibold drop-shadow-[0_0_12px_rgba(255,42,75,0.45)]'
                          : 'text-white'
                        : 'text-[#475569] opacity-35'
                    }`}
                  >
                    {word}
                  </span>
                  {' '}
                </React.Fragment>
              );
            })}
          </p>
        </div>

        {/* 3 Full-Width Telemetry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-[rgba(255,42,75,0.18)] w-full">
          {/* Card 1: Featured repositories */}
          <TiltCard highlight>
            <div className="flex flex-col justify-between h-full space-y-3 p-1 text-left">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--red)] font-semibold flex items-center gap-1.5">
                  <Terminal size={13} />
                  BEST_REPOS
                </span>
                <HexDecal variant="bracket" text="0x01" />
              </div>

              <div>
                <Odometer value={3} suffix="" duration={1400} />
                <div className="font-mono text-[11px] text-[var(--ink)] font-semibold mt-1">
                  GITHUB PROJECTS
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {OPERATOR_DATA.featuredRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url || undefined}
                      target={repo.url ? "_blank" : undefined}
                      rel={repo.url ? "noopener noreferrer" : undefined}
                      className="rounded border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-[#d4d4d8] hover:border-[var(--red)] hover:text-white transition-colors"
                    >
                      {repo.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[rgba(255,42,75,0.12)] font-mono text-[10px] text-[var(--green)] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-ping" />
                <span>SOURCE CODE ON GITHUB</span>
              </div>
            </div>
          </TiltCard>

          {/* Card 2: ReconStrike module count */}
          <TiltCard highlight>
            <div className="flex flex-col justify-between h-full space-y-3 p-1 text-left">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--amber)] font-semibold flex items-center gap-1.5">
                  <Radar size={13} />
                  SCHOLARLENSAI
                </span>
                <HexDecal variant="bracket" text="0x02" />
              </div>

              <div>
                <Odometer value={1} suffix="" duration={1600} />
                <div className="font-mono text-[11px] text-[var(--ink)] font-semibold mt-1">
                  AI RESEARCH PROJECT
                </div>
                <div className="font-body text-[11px] text-[var(--mute)] mt-1 leading-tight">
                  ScholarLensAI — an AI powered academic research assistant.
                </div>
              </div>

              <div className="pt-2 border-t border-[rgba(255,42,75,0.12)] font-mono text-[10px] text-[var(--red)] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]" />
                <span>SCHOLARLENSAI PROJECT</span>
              </div>
            </div>
          </TiltCard>

          {/* Card 3: Completed internship */}
          <TiltCard highlight>
            <div className="flex flex-col justify-between h-full space-y-3 p-1 text-left">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--red)] font-semibold flex items-center gap-1.5">
                  <ShieldCheck size={13} />
                  CYBERSECURITY_INTERNSHIP
                </span>
                <HexDecal variant="bracket" text="0x03" />
              </div>

              <div>
                <Odometer value={2} suffix="" duration={1800} />
                <div className="font-mono text-[11px] text-[var(--ink)] font-semibold mt-1">
                  CYBERSECURITY INTERNSHIP
                </div>
                <div className="font-body text-[11px] text-[var(--mute)] mt-1 leading-tight">
                  Completed internship experience with Tech Hierarchy and the National Centre for Cyber Security.
                </div>
              </div>

              <div className="pt-2 border-t border-[rgba(255,42,75,0.12)] font-mono text-[10px] text-[var(--mute)] flex items-center gap-1">
                <Activity size={10} className="text-[var(--red)]" />
                <span>COMPLETED</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </SceneTransition>
    </section>
  );
};
