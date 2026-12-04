import React from 'react';
import { SCENES, director } from '../engine/director';
import { OPERATOR_DATA } from '../data';

interface ChromeProps {
  activeSceneIndex: number;
  progress: number;
}

const NAV_LABELS = [
  'Overview',
  'About',
  'Weaponry',
  'Operations',
  'Education',
  'Arsenal',
  'Credentials',
  'Contact',
];

export const Chrome: React.FC<ChromeProps> = ({
  activeSceneIndex,
  progress,
}) => {
  const currentScene = SCENES[activeSceneIndex] || SCENES[0];

  return (
    <>
      {/* ========================================================
          REFINED EDITORIAL STUDIO HEADER (Zero AI Clutter)
         ======================================================== */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 px-6 md:px-12 lg:px-16 bg-[#0b0b0e]/80 backdrop-blur-xl border-b border-white/[0.07] flex items-center justify-between">
        {/* Left: Brand Signature */}
        <button
          onClick={() => director.scrollToScene(0)}
          className="flex items-baseline gap-2.5 group cursor-pointer"
          title="Back to top"
        >
          <span className="font-display text-base font-extrabold tracking-tight text-[#efe6d5] group-hover:text-white transition-colors">
            Umar.
          </span>
          <span className="hidden sm:inline font-serif-editorial text-sm text-[#8e929b]">
            Security Researcher
          </span>
        </button>

        {/* Center: Clean Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.07] p-1">
          {SCENES.map((scene, idx) => {
            const isActive = activeSceneIndex === idx;
            return (
              <button
                key={scene.id}
                onClick={() => director.scrollToScene(idx)}
                className={`px-3.5 py-1 rounded-full font-body text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#efe6d5] text-[#0b0b0e] font-semibold shadow-sm'
                    : 'text-[#8e929b] hover:text-[#f4f1ea]'
                }`}
              >
                {NAV_LABELS[idx] || scene.id}
              </button>
            );
          })}
        </nav>

        <a
          href={OPERATOR_DATA.links.resume}
          download
          className="rounded-full border border-white/[0.14] px-4 py-2 font-body text-xs font-medium text-[#efe6d5] transition-colors hover:border-white/30 hover:bg-white/[0.05]"
        >
          Dossier ↗
        </a>
      </header>

      {/* Minimalist Bottom Progress Rail */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 h-9 px-6 md:px-12 lg:px-16 bg-[#0b0b0e]/85 backdrop-blur-xl border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-[#8e929b]">
        <div className="flex items-center gap-4">
          <span className="text-[#efe6d5] font-medium">
            0{activeSceneIndex + 1} / 0{SCENES.length}
          </span>
          <span className="hidden sm:inline text-white/20">—</span>
          <span className="hidden sm:inline tracking-wide">
            {currentScene.title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-[#8e929b]/70">
            {OPERATOR_DATA.name}
          </span>
          <div className="w-24 md:w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#efe6d5] transition-all duration-150 ease-out"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span className="text-[#efe6d5] w-8 text-right">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </footer>
    </>
  );
};
