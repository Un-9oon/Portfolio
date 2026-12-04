import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { OPERATOR_DATA } from '../data';
import { SceneTransition } from '../components/SceneTransition';

export const CredentialsScene: React.FC = () => {
  const [cylinderAngle, setCylinderAngle] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const dragState = useRef<{ pointerId: number; startX: number; startAngle: number } | null>(null);

  const creds = OPERATOR_DATA.credentials;
  const numItems = creds.length;
  const angleStep = 360 / numItems;
  const radius = 390;

  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setCylinderAngle((prev) => prev - 0.35);
    }, 30);
    return () => clearInterval(interval);
  }, [autoRotate]);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = { pointerId: event.pointerId, startX: event.clientX, startAngle: cylinderAngle };
    setAutoRotate(false);
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setCylinderAngle(drag.startAngle + (event.clientX - drag.startX) * 0.55);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragState.current?.pointerId !== event.pointerId) return;
    dragState.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    setAutoRotate(true);
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-start px-6 md:px-12 lg:px-16 pt-24 md:pt-28 pb-16 overflow-hidden">
      <SceneTransition className="relative z-20 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-7">
          <div className="mb-3 font-mono text-xs text-[#8e929b] tracking-[0.2em] uppercase">
            07 — Validations &amp; Labs
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#efe6d5] tracking-tight">
            Credentials &amp;{' '}
            <span className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl text-[var(--red)] font-normal">
              Lab Validation
            </span>
          </h2>
          <p className="font-body text-sm md:text-base text-[#8e929b] mt-3 leading-relaxed">
            Formally accredited Cisco Networking, Ethical Hacking, SOC Operations certifications,
            and competitive Hackathon validations.
          </p>
        </div>

        {/* 3D Rotating Cylinder Carousel */}
        <div
          className="relative w-full h-[440px] md:h-[500px] flex items-center justify-center select-none my-0 cursor-grab active:cursor-grabbing touch-pan-y"
          style={{ perspective: '1450px' }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          aria-label="Credential cards. Drag left or right to rotate."
        >
          <div
            className="relative w-full h-full flex items-center justify-center transition-transform duration-75"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${cylinderAngle}deg)`,
            }}
          >
            {creds.map((cred, idx) => {
              const itemAngle = idx * angleStep;
              return (
                <div
                  key={cred.id}
                  style={{
                    transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                  }}
                  className="absolute w-[320px] sm:w-[370px] p-7 rounded-xl bg-[rgba(12,16,26,0.95)] border border-[rgba(255,42,75,0.35)] shadow-[0_15px_35px_rgba(0,0,0,0.85)] backdrop-blur-md pointer-events-none hover:border-[var(--red)] transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[var(--red)] font-bold tracking-wider px-2.5 py-0.5 rounded bg-[rgba(255,42,75,0.12)] border border-[rgba(255,42,75,0.25)]">
                      {cred.code}
                    </span>
                    <Award size={18} className="text-[var(--red)]" />
                  </div>

                  <h4 className="font-display text-xl text-[var(--ink)] leading-snug">
                    {cred.title}
                  </h4>
                  <div className="font-mono text-xs text-[var(--mute)] mt-1 font-semibold">
                    {cred.issuer}
                  </div>

                  <p className="font-body text-xs sm:text-sm text-[#cbd5e1] mt-3 leading-relaxed">
                    {cred.description}
                  </p>

                  <div className="mt-5 pt-3 border-t border-[rgba(255,42,75,0.15)] flex items-center justify-between font-mono text-[11px]">
                    <span className="flex items-center gap-1.5 text-[var(--green)] font-semibold">
                      <CheckCircle2 size={13} />
                      VALIDATED
                    </span>
                    <span className="text-[var(--mute)]">ISSUED {cred.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => {
              setAutoRotate(false);
              setCylinderAngle((prev) => prev + angleStep);
            }}
            className="p-2.5 rounded-lg bg-[#0e1322] border border-[rgba(255,42,75,0.25)] text-[var(--ink)] hover:border-[var(--red)] hover:bg-[rgba(255,42,75,0.1)] transition-colors"
            title="Previous credential"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="px-4 py-2 rounded-lg bg-[#0e1322] border border-[rgba(255,42,75,0.25)] text-xs font-mono text-[var(--ink)] hover:border-[var(--red)] flex items-center gap-2 transition-colors"
          >
            {autoRotate ? (
              <>
                <Pause size={12} className="text-[var(--amber)]" />
                <span>PAUSE 360° ROTATION</span>
              </>
            ) : (
              <>
                <Play size={12} className="text-[var(--green)]" />
                <span>RESUME ROTATION</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              setAutoRotate(false);
              setCylinderAngle((prev) => prev - angleStep);
            }}
            className="p-2.5 rounded-lg bg-[#0e1322] border border-[rgba(255,42,75,0.25)] text-[var(--ink)] hover:border-[var(--red)] hover:bg-[rgba(255,42,75,0.1)] transition-colors"
            title="Next credential"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </SceneTransition>
    </section>
  );
};
