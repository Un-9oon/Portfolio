import React, { useState } from 'react';
import { Mail, Key, Check, Copy, ExternalLink, ShieldCheck, FileText } from 'lucide-react';
import { OPERATOR_DATA } from '../data';
import { SceneTransition } from '../components/SceneTransition';

export const BriefingScene: React.FC = () => {
  const [copiedPgp, setCopiedPgp] = useState(false);

  const copyFingerprint = () => {
    navigator.clipboard.writeText(OPERATOR_DATA.pgpFingerprint);
    setCopiedPgp(true);
    setTimeout(() => setCopiedPgp(false), 2000);
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-16 py-24 md:py-28 overflow-hidden">
      {/* Full crimson ambient glow & Giant Backdrop "SECURE / COMMS" */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 opacity-10">
        <span className="font-display text-[18vw] text-stroke-red leading-none">
          SECURE
        </span>
        <span className="font-display text-[18vw] text-stroke-red leading-none">
          COMMS
        </span>
      </div>

      <SceneTransition className="relative z-20 w-full">
        {/* Section Header */}
        <div className="text-center mb-4 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">
          08 — Direct Comms
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-center text-[#efe6d5] tracking-tight mb-4">
          Secure Briefing &amp;{' '}
          <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">
            Contact
          </span>
        </h2>

        <p className="font-body text-sm md:text-base text-[#8e929b] text-center max-w-2xl mx-auto mb-12 leading-relaxed">
          Open to enterprise Red Team operations, stealth adversary emulation engagements, and
          advanced endpoint security research.
        </p>

        {/* Full-Width Encrypted Contact Chassis */}
        <div className="w-full rounded-2xl bg-[var(--surface)]/95 border border-white/10 p-6 md:p-10 lg:p-12 shadow-2xl backdrop-blur-md relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Direct Dispatch & Engagement Scope */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 lg:pr-8 lg:border-r border-white/10">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#efe6d5] shrink-0">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[#8e929b] tracking-wider uppercase">
                      Primary Dispatch
                    </div>
                    <a
                      href={`mailto:${OPERATOR_DATA.email}`}
                      className="font-body text-base sm:text-lg xl:text-xl text-[#efe6d5] hover:text-[var(--red)] transition-colors font-semibold tracking-tight break-all"
                    >
                      {OPERATOR_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#0b0b0e] border border-white/[0.08]">
                  <span className="font-mono text-xs text-[#8e929b]">Signal Dispatch</span>
                  <span className="font-mono text-xs text-[var(--green)] font-medium tracking-wider">
                    {OPERATOR_DATA.signalId}
                  </span>
                </div>
              </div>

              <div className="p-4 md:p-5 rounded-xl bg-[#11131a] border border-white/[0.10] space-y-3">
                <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#efe6d5] tracking-[0.12em] uppercase">
                  <ShieldCheck size={15} className="text-[var(--red)] shrink-0" />
                  <span>Engagement Scope</span>
                  <span className="ml-auto text-[10px] text-[#777b85] tracking-wider">01 / SERVICES</span>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label="Engagement services">
                  {[
                    'Penetration Testing',
                    'Security Audits',
                    'Mobile Apps Development',
                    'Malware Development',
                    'Tools Development',
                    'Security Analyst',
                    'Open for Research Work',
                  ].map((scope) => (
                    <li
                      key={scope}
                      className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5 font-body text-xs text-[#c8cad0] leading-snug"
                    >
                      {scope}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: PGP Fingerprint + Direct Network Links */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              {/* PGP Fingerprint section */}
              <div className="p-5 md:p-6 rounded-xl bg-[#0b0b0e] border border-white/[0.08] font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 text-[#8e929b] mb-3.5">
                  <div className="flex items-center gap-2 text-[#efe6d5] font-medium tracking-wider">
                    <Key size={14} className="text-[var(--red)]" />
                    <span>OpenPGP Public Key Fingerprint</span>
                  </div>
                  <button
                    onClick={copyFingerprint}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-[11px] text-[#efe6d5] transition-colors border border-white/10 cursor-pointer"
                  >
                    {copiedPgp ? (
                      <>
                        <Check size={13} className="text-[var(--green)]" />
                        <span className="text-[var(--green)] font-semibold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Hash</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-[#d4d4d8] tracking-widest break-all text-xs sm:text-sm select-all bg-[#121217] p-3.5 rounded-lg border border-white/[0.06]">
                  {OPERATOR_DATA.pgpFingerprint}
                </div>
              </div>

              {/* Direct Network Links */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={OPERATOR_DATA.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-[104px] w-[104px] shrink-0 flex-col items-center justify-center gap-2 p-3 rounded-xl bg-[#0b0b0e] border border-white/[0.08] hover:border-[var(--red)]/60 hover:bg-[#111116] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(255,42,75,0.12)] text-[#efe6d5] text-center transition-all duration-300 font-body text-xs font-medium"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-[#a7a9af] transition-colors duration-300 group-hover:border-[var(--red)]/40 group-hover:text-white">
                      <span className="absolute inset-0 rounded-lg bg-[var(--red)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-25" />
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="relative h-[18px] w-[18px] shrink-0 fill-current transition-transform duration-300 ease-out group-hover:scale-125 group-hover:-rotate-12">
                        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.75-.24.75-.53v-2.05c-3.07.67-3.72-1.3-3.72-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.1.08 1.68 1.13 1.68 1.13.99 1.68 2.58 1.2 3.21.92.1-.72.39-1.2.7-1.48-2.45-.28-5.02-1.23-5.02-5.47 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .92-.3 3.05 1.13a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.04-1.13 3.04-1.13.61 1.52.23 2.64.12 2.92.71.77 1.12 1.76 1.12 2.96 0 4.25-2.58 5.18-5.04 5.46.4.35.75 1.02.75 2.06V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
                      </svg>
                    </span>
                    <span>GitHub</span>
                  </div>
                  <ExternalLink size={13} className="absolute right-3 top-3 text-[#8e929b] group-hover:text-[#efe6d5] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0" />
                </a>

                <a
                  href={OPERATOR_DATA.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-[104px] w-[104px] shrink-0 flex-col items-center justify-center gap-2 p-3 rounded-xl bg-[#0b0b0e] border border-white/[0.08] hover:border-[#0a66c2]/70 hover:bg-[#111116] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(10,102,194,0.16)] text-[#efe6d5] text-center transition-all duration-300 font-body text-xs font-medium"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-[#a7a9af] transition-colors duration-300 group-hover:border-[#0a66c2]/50 group-hover:text-white">
                      <span className="absolute inset-0 rounded-lg bg-[#0a66c2] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-30" />
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="relative h-[18px] w-[18px] shrink-0 fill-current transition-transform duration-300 ease-out group-hover:scale-125 group-hover:-rotate-6">
                        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM6.82 20.45H3.86V9h2.96v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0Z" />
                      </svg>
                    </span>
                    <span>LinkedIn</span>
                  </div>
                  <ExternalLink size={13} className="absolute right-3 top-3 text-[#8e929b] group-hover:text-[#efe6d5] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0" />
                </a>

                <a
                  href={OPERATOR_DATA.links.resume}
                  download
                  className="group relative flex h-[104px] w-[104px] shrink-0 flex-col items-center justify-center gap-2 p-3 rounded-xl bg-[#0b0b0e] border border-white/[0.08] hover:border-[var(--red)]/60 hover:bg-[#111116] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(255,42,75,0.12)] text-[#efe6d5] text-center transition-all duration-300 font-body text-xs font-medium"
                >
                  <FileText size={18} className="text-[#a7a9af] transition-transform duration-300 group-hover:scale-110" />
                  <span>Dossier</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Sign-off */}
        <div className="text-center font-mono text-xs text-[var(--mute)] mt-14 space-y-1.5 pb-6">
          <div className="text-[var(--ink)] font-semibold">
            MUHAMMAD UMAR SHAHZAD // ADVERSARY EMULATION &amp; KERNEL SYSTEMS MANIPULATOR
          </div>
        </div>
      </SceneTransition>
    </section>
  );
};
