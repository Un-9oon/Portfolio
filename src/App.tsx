import React, { useRef } from 'react';
import { useScrollDirector, useWindowDimensions } from './engine/hooks';
import { director, SCENES } from './engine/director';
import { Stage } from './components/Stage';
import { Chrome } from './components/Chrome';
import { HeroScene } from './scenes/Hero';
import { AboutScene } from './scenes/About';
import { WeaponryScene } from './scenes/Weaponry';
import { OperationsScene } from './scenes/Operations';
import { EducationScene } from './scenes/Education';
import { ArsenalScene } from './scenes/Arsenal';
import { CredentialsScene } from './scenes/Credentials';
import { BriefingScene } from './scenes/Briefing';

export const App: React.FC = () => {
  const wheelTransitionCooldown = useRef(false);
  const touchStartY = useRef<number | null>(null);
  const { progress, activeSceneIndex, frameIndex } = useScrollDirector();
  const { isMobile } = useWindowDimensions();

  // Continuous exact scene position (0.0 -> 6.0)
  const exactScene = progress * (SCENES.length - 1);

  // Balanced, commanding operator stage scale & framing per scene
  const getStageTransform = () => {
    if (isMobile) {
      return activeSceneIndex === 0
        ? 'translateY(4%) scale(0.94)'
        : 'translateY(2%) scale(0.82)';
    }
    switch (activeSceneIndex) {
      case 0: // Hero: editorial portrait centered inside PORTFOLIO
        return 'translateX(0%) translateY(4%) scale(1.04)';
      case 1: // About: subtle backdrop behind manifesto
        return 'translateX(0%) translateY(2%) scale(0.94)';
      case 2: // Weaponry: backdrop behind console
        return 'translateX(0%) translateY(2%) scale(0.92)';
      case 3: // Operations: backdrop behind 2-column grid
        return 'translateX(0%) translateY(2%) scale(0.94)';
      case 4: // Education: centered behind academic record
        return 'translateX(0%) translateY(2%) scale(0.94)';
      case 5: // Arsenal: centered, competencies orbit around him
        return 'translateX(0%) translateY(2%) scale(1.00)';
      case 6: // Credentials: framed behind cylinder
        return 'translateX(0%) translateY(-4%) scale(0.92)';
      case 7: // Briefing: presence behind comms
        return 'translateX(0%) translateY(-6%) scale(0.95)';
      default:
        return 'translateX(0%) scale(0.96)';
    }
  };

  const getStageOpacity = () => {
    if (isMobile) {
      return activeSceneIndex === 0 ? 1 : 0.24;
    }
    switch (activeSceneIndex) {
      case 0:
        return 1;
      case 1:
        return 0.26;
      case 2:
        return 0.20;
      case 3:
        return 0.10;
      case 4:
        return 0.20;
      case 5:
        return 0.94;
      case 6:
        return 0.58;
      case 7:
        return 0.85;
      default:
        return 0.9;
    }
  };

  const heroWordmarkOpacity = Math.max(0, 1 - exactScene * 1.45);
  const heroWordmarkY = -exactScene * 64;

  const transitionSceneAtBoundary = (
    panel: HTMLDivElement,
    sceneIndex: number,
    movingDown: boolean,
  ) => {
    const maxScroll = Math.max(0, panel.scrollHeight - panel.clientHeight);
    const atTop = panel.scrollTop <= 1;
    const atBottom = panel.scrollTop >= maxScroll - 1;
    const reachedBoundary = movingDown ? atBottom : atTop;

    if (!reachedBoundary) return false;

    // Keep one swipe or trackpad momentum sequence from skipping scenes.
    if (wheelTransitionCooldown.current) return true;

    const nextScene = sceneIndex + (movingDown ? 1 : -1);
    if (nextScene < 0 || nextScene >= SCENES.length) return false;

    wheelTransitionCooldown.current = true;
    window.setTimeout(() => {
      wheelTransitionCooldown.current = false;
    }, 1500);
    director.scrollToScene(nextScene);
    return true;
  };

  const handleSceneWheel = (event: React.WheelEvent<HTMLDivElement>, sceneIndex: number) => {
    // Keep Lenis from also scrolling the page track while the scene panel uses
    // its own native scroll. React's target/bubble handler runs before Lenis'
    // window listener; default scrolling inside this panel remains enabled.
    event.stopPropagation();
    if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;

    if (transitionSceneAtBoundary(event.currentTarget, sceneIndex, event.deltaY > 0)) {
      event.preventDefault();
    }
  };

  const handleSceneTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const handleSceneTouchEnd = (event: React.TouchEvent<HTMLDivElement>, sceneIndex: number) => {
    const startY = touchStartY.current;
    touchStartY.current = null;
    if (startY === null) return;

    const endY = event.changedTouches[0]?.clientY;
    if (endY === undefined) return;
    const swipeDistance = endY - startY;
    if (Math.abs(swipeDistance) < 45) return;

    // On touch screens, swiping up advances after the current scene is fully
    // read; swiping down returns to the previous scene at the top boundary.
    if (transitionSceneAtBoundary(event.currentTarget, sceneIndex, swipeDistance < 0)) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const sceneNodes = [
    <HeroScene key="hero" />,
    <AboutScene key="about" progress={progress} />,
    <WeaponryScene key="weaponry" />,
    <OperationsScene key="operations" />,
    <EducationScene key="education" />,
    <ArsenalScene key="arsenal" />,
    <CredentialsScene key="credentials" />,
    <BriefingScene key="briefing" />,
  ];

  return (
    <div className="relative bg-[var(--bg)] text-[var(--ink)] selection:bg-[var(--red)] selection:text-white">
      {/* 1. Static Non-Flickering Architectural Grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0 static-cyber-grid"
        style={{
          maskImage: 'radial-gradient(ellipse 78% 72% at 50% 45%, black 20%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 78% 72% at 50% 45%, black 20%, transparent 85%)',
        }}
      />

      {/* 2. Subtle Warm Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_35%,rgba(239,230,213,0.03),transparent_65%)]" />

      {/* Persistent Editorial Chrome */}
      <Chrome
        activeSceneIndex={activeSceneIndex}
        progress={progress}
      />

      {/* Hero Editorial Wordmark Layer 1 (Solid Cream — Behind Portrait) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[5] flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{
          opacity: heroWordmarkOpacity,
          transform: `translate3d(0, ${heroWordmarkY.toFixed(1)}px, 0)`,
          visibility: heroWordmarkOpacity <= 0.01 ? 'hidden' : 'visible',
        }}
      >
        <span className="font-cover text-[19.2vw] sm:text-[18.8vw] lg:text-[18.4vw] leading-[0.85] tracking-[0.02em] text-[#EFE6D5] whitespace-nowrap translate-y-[2%]">
          PORTFOLIO
        </span>
      </div>

      {/* Fixed Central / Responsive Operator Stage (Enlarged Portrait) */}
      <div className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none overflow-hidden">
        <div
          style={{
            transform: getStageTransform(),
            transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
            opacity: getStageOpacity(),
          }}
          className="w-full flex items-center justify-center"
        >
          <Stage frameIndex={frameIndex} isMobile={isMobile} />
        </div>
      </div>

      {/* Hero Editorial Wordmark Layer 2 (Outline Stroke — In Front of Portrait) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[15] flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{
          opacity: heroWordmarkOpacity,
          transform: `translate3d(0, ${heroWordmarkY.toFixed(1)}px, 0)`,
          visibility: heroWordmarkOpacity <= 0.01 ? 'hidden' : 'visible',
        }}
      >
        <span className="font-cover text-[19.2vw] sm:text-[18.8vw] lg:text-[18.4vw] leading-[0.85] tracking-[0.02em] text-stroke-cream whitespace-nowrap translate-y-[2%]">
          PORTFOLIO
        </span>
      </div>

      {/* Pinned Cinematic Cross-Transition Viewport (All 7 Scenes Morph Smoothly in Place) */}
      <main className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
        {sceneNodes.map((node, idx) => {
          const delta = idx - exactScene;
          const presence = Math.max(0, 1 - Math.abs(delta) * 1.45);
          const isActive = idx === activeSceneIndex;
          const isVisible = isActive || presence > 0.01;
          const isInteractive = isActive;
          // Keep the selected scene crisp. Fading the selected scene itself made
          // all of its text and cards look washed out during scroll transitions.
          const sceneOpacity = isActive ? 1 : presence * 0.12;
          const translateY = delta > 0 ? delta * 75 : delta * 60;
          const scale = delta > 0 ? 0.95 + presence * 0.05 : 1 + (1 - presence) * 0.03;

          return (
            <div
              key={SCENES[idx].id}
              aria-hidden={!isInteractive}
              style={{
                opacity: sceneOpacity,
                transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
                visibility: isVisible ? 'visible' : 'hidden',
                pointerEvents: isInteractive ? 'auto' : 'none',
                willChange: 'transform, opacity',
              }}
              className="absolute inset-0 w-full h-full overflow-y-auto overscroll-y-contain no-scrollbar"
              data-lenis-prevent={isInteractive ? '' : undefined}
              data-scene-index={idx}
              onWheel={isInteractive ? (event) => handleSceneWheel(event, idx) : undefined}
              onTouchStart={isInteractive ? handleSceneTouchStart : undefined}
              onTouchEnd={isInteractive ? (event) => handleSceneTouchEnd(event, idx) : undefined}
            >
              {node}
            </div>
          );
        })}
      </main>

      {/* Scroll Track Driving the 7-Scene Cinematic Transitions */}
      <div aria-hidden="true" className="relative w-full pointer-events-none">
        {SCENES.map((scene) => (
          <div key={scene.id} className="scene-scroll-marker h-screen w-full" />
        ))}
      </div>
    </div>
  );
};

export default App;
