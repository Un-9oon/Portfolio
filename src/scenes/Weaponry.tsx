import React, { useState } from 'react';
import { Zap, ChevronRight, ShieldAlert, Cpu } from 'lucide-react';
import { OPERATOR_DATA, ProjectWeapon } from '../data';
import { TerminalWidget } from '../components/TerminalWidget';
import { HexDecal } from '../components/HexDecal';
import { SceneTransition } from '../components/SceneTransition';

export const WeaponryScene: React.FC = () => {
  const [selectedWeapon, setSelectedWeapon] = useState<ProjectWeapon>(OPERATOR_DATA.weapons[0]);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-16 py-24 md:py-28 overflow-hidden">
      {/* 90s Cyber War Room Perspective Wireframe Grid */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 war-room-perspective overflow-hidden">
        <div className="war-room-plane absolute -bottom-48 -left-1/4 w-[150%] h-[120%]" />
      </div>

      <SceneTransition className="relative z-20 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/10">
          <div>
            <div className="mb-2 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">
              03 — Offensive Arsenal
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#efe6d5] tracking-tight">
              Offensive Tooling &amp;{' '}
              <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">
                Exploits
              </span>
            </h2>
          </div>
          <div className="font-body text-sm text-[#8e929b] max-w-md leading-relaxed">
            Ring-0 kernel instrumentation, eBPF telemetry hooks, and custom evasion payloads
            tested against enterprise endpoint defenses.
          </div>
        </div>

        {/* Tactical Cockpit Layout: Left Navigator + Right Detailed Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Compact, Razor-Sharp Weapon Selectors */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="font-mono text-[10px] text-[var(--mute)] px-1 mb-2 tracking-widest flex items-center justify-between">
              <span>SELECT_IMPLANT // ARCH</span>
              <span className="text-[var(--red)] font-bold">{OPERATOR_DATA.weapons.length} ACTIVE</span>
            </div>

            {OPERATOR_DATA.weapons.map((weapon) => {
              const isSelected = selectedWeapon.id === weapon.id;
              return (
                <button
                  key={weapon.id}
                  onClick={() => setSelectedWeapon(weapon)}
                  className={`w-full text-left p-3.5 rounded-lg cursor-pointer transition-all duration-200 border relative ${
                    isSelected
                      ? 'bg-[#151c2e] border-[var(--red)] shadow-[0_0_20px_rgba(255,42,75,0.3)]'
                      : 'bg-[#090d18]/90 border-[rgba(255,42,75,0.15)] hover:border-[rgba(255,42,75,0.4)] hover:bg-[#0e1424]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-[var(--mute)] tracking-wider">
                      {weapon.callsign}
                    </span>
                    <HexDecal variant="mitre" text={weapon.mitreTag.split('/')[0].trim()} />
                  </div>

                  <div className="font-display text-lg text-[var(--ink)] tracking-wide flex items-center justify-between">
                    <span className={isSelected ? 'text-[var(--red)] font-bold' : ''}>
                      {weapon.name}
                    </span>
                    {isSelected && <ChevronRight size={16} className="text-[var(--red)]" />}
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1">
                    {weapon.stack.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 rounded bg-[rgba(255,255,255,0.05)] text-[9px] font-mono text-[#cbd5e1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Active Indicator Bar on Left */}
                  {isSelected && (
                    <div className="absolute left-0 top-2 bottom-2 w-1 bg-[var(--red)] rounded-r" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Full Deep Payload Architecture & Disassembly Console */}
          <div className="lg:col-span-8">
            <div className="rounded-xl bg-[#0a0e1a]/95 border border-[rgba(255,42,75,0.35)] p-6 md:p-8 relative shadow-2xl backdrop-blur-md">
              {/* Tactical Corners */}
              <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[var(--red)]" />
              <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[var(--red)]" />
              <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-[var(--red)]" />
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[var(--red)]" />

              {/* Console Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(255,42,75,0.18)] mb-6">
                <div>
                  <div className="font-mono text-xs text-[var(--red)] tracking-widest font-bold flex items-center gap-2">
                    <Zap size={14} />
                    {selectedWeapon.category}
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mt-1 tracking-tight">
                    {selectedWeapon.name}
                  </h3>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-left sm:text-right font-mono text-xs">
                    <div className="text-[var(--mute)] text-[10px]">THREAT LEVEL</div>
                    <div className="text-[var(--red)] font-bold tracking-wider flex items-center gap-1">
                      <ShieldAlert size={12} />
                      {selectedWeapon.threatLevel}
                    </div>
                  </div>

                  <div className="px-3 py-1 rounded bg-[rgba(255,42,75,0.1)] border border-[rgba(255,42,75,0.25)] font-mono text-xs text-[var(--ink)]">
                    <span className="text-[var(--mute)]">MITRE: </span>
                    <span className="text-[var(--red)] font-semibold">{selectedWeapon.mitreTag}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="font-body text-sm md:text-base text-[#cbd5e1] leading-relaxed mb-6">
                {selectedWeapon.description}
              </p>

              {/* Architectural Highlights */}
              <div className="space-y-2.5 mb-8 bg-[#070a14] p-4 rounded-lg border border-[rgba(255,42,75,0.12)]">
                <div className="font-mono text-[10px] text-[var(--mute)] tracking-wider mb-2 flex items-center gap-1.5">
                  <Cpu size={12} className="text-[var(--green)]" />
                  KEY ARCHITECTURAL HIGHLIGHTS
                </div>
                {selectedWeapon.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#cbd5e1] leading-relaxed">
                    <span className="text-[var(--red)] mt-0.5 font-mono font-bold">0{idx + 1}.</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              {/* Terminal Disassembly & Live Stream */}
              <TerminalWidget
                title={`${selectedWeapon.name.toUpperCase()} // EXPLOIT_TELEMETRY`}
                disassembly={selectedWeapon.disassembly}
                telemetry={selectedWeapon.terminalOutput}
                packetFlow={selectedWeapon.packetFlow}
              />
            </div>
          </div>
        </div>
      </SceneTransition>
    </section>
  );
};
