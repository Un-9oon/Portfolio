import React from 'react';
import { OPERATOR_DATA } from '../data';
import { director } from '../engine/director';

export const HeroScene: React.FC = () => {
  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-16 pt-24 pb-16 overflow-hidden select-none"
    >
      {/* Top Corners: Stylish Editorial Role (Left) + Minimalist Arrow (Right) */}
      <div className="relative z-20 w-full flex items-start justify-between gap-6">
        <div className="flex flex-col">
          <p className="font-body text-sm sm:text-base md:text-lg font-medium tracking-wide text-[#efe6d5]">
            Red Team Operator
          </p>
          <p className="font-serif-editorial text-base sm:text-lg md:text-xl text-[#8e929b] leading-tight">
            &amp; Cybersecurity Specialist
          </p>
        </div>

        <button
          type="button"
          onClick={() => director.scrollToScene(1)}
          aria-label="Scroll to About section"
          className="group flex items-center gap-3 pt-1 text-[#efe6d5]/80 hover:text-[#efe6d5] transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline font-serif-editorial text-base opacity-0 group-hover:opacity-100 transition-opacity">
            Explore work
          </span>
          <svg
            width="80"
            height="16"
            viewBox="0 0 80 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:translate-x-1.5"
          >
            <line x1="0" y1="8" x2="77" y2="8" stroke="currentColor" strokeWidth="1.25" />
            <path
              d="M71 2L78 8L71 14"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Center Spacer — Occupied by Fixed 3-Layer Editorial Composition (Solid PORTFOLIO + Portrait + Outline PORTFOLIO) */}
      <div className="flex-1" />

      {/* Bottom Corners: Full Name (Left) + Domain (Right) */}
      <div className="relative z-20 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-[#efe6d5]">
            {OPERATOR_DATA.name}
          </h1>
          <p className="font-serif-editorial text-sm sm:text-base text-[#8e929b] mt-0.5">
            Penetration Tester
          </p>
        </div>

        <button
          type="button"
          onClick={() => director.scrollToScene(2)}
          className="font-mono text-xs tracking-wider text-[#efe6d5]/80 hover:text-[#efe6d5] transition-colors cursor-pointer"
        >
          www.0xumar.sec
        </button>
      </div>
    </section>
  );
};
