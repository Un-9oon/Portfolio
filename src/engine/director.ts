import Lenis from 'lenis';
import gsap from 'gsap';

export interface SceneConfig {
  id: string;
  code: string;
  title: string;
  callsign: string;
  frameRange: [number, number];
  isReversed?: boolean;
}

export const SCENES: SceneConfig[] = [
  {
    id: 'hero',
    code: '[0x01] // BREACH_INCEPTION',
    title: 'OPERATOR INCEPTION',
    callsign: 'INITIAL_ACCESS',
    frameRange: [0, 9],
  },
  {
    id: 'about',
    code: '[0x02] // THREAT_ACTOR_PROFILE',
    title: 'OPERATOR PROFILE',
    callsign: 'SHADOW_LAYER',
    frameRange: [10, 19],
  },
  {
    id: 'weaponry',
    code: '[0x03] // OFFENSIVE_TOOLING',
    title: 'EXPLOITS & EVASION',
    callsign: 'PAYLOAD_STACK',
    frameRange: [20, 29],
  },
  {
    id: 'operations',
    code: '[0x04] // TACTICAL_ENGAGEMENTS',
    title: 'OPERATIONS TIMELINE',
    callsign: 'NCCS_ENGAGEMENT',
    frameRange: [30, 39],
  },
  {
    id: 'education',
    code: '[0x05] // ACADEMIC_RECORD',
    title: 'EDUCATION BACKGROUND',
    callsign: 'ACADEMIC_PROFILE',
    frameRange: [40, 49],
  },
  {
    id: 'arsenal',
    code: '[0x06] // MITRE_MATRIX',
    title: 'ARSENAL & ORBIT',
    callsign: 'TACTICAL_ORBIT',
    frameRange: [50, 59],
  },
  {
    id: 'credentials',
    code: '[0x07] // VALIDATIONS_LABS',
    title: 'CREDENTIALS & LABS',
    callsign: 'CYBER_ACADEMY',
    frameRange: [60, 69],
  },
  {
    id: 'briefing',
    code: '[0x08] // SECURE_COMMS',
    title: 'ENCRYPTED BRIEFING',
    callsign: 'CONTACT_SIGNAL',
    frameRange: [70, 79],
    isReversed: true,
  },
];

export type ScrollCallback = (state: {
  progress: number;
  activeSceneIndex: number;
  activeScene: SceneConfig;
  frameIndex: number;
}) => void;

class DirectorEngine {
  private lenis: Lenis | null = null;
  private listeners: Set<ScrollCallback> = new Set();
  private tickerCallback: ((time: number) => void) | null = null;
  private sceneTransitionLocked = false;

  init() {
    if (typeof window === 'undefined') return;

    // Spec: Lenis lerp: 0.075, driven by gsap.ticker with lagSmoothing(0)
    gsap.ticker.lagSmoothing(0);

    this.lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.075,
    });

    this.tickerCallback = (time: number) => {
      this.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(this.tickerCallback);

    this.lenis.on('scroll', (e: { progress: number }) => {
      this.handleScroll(e.progress);
    });

    // Also trigger initial handleScroll
    setTimeout(() => this.handleScroll(0), 100);
  }

  private handleScroll(scrollProgress: number) {
    const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
    const exactScene = clampedProgress * (SCENES.length - 1);
    const activeSceneIndex = Math.max(0, Math.min(SCENES.length - 1, Math.round(exactScene)));
    const sceneFraction = Math.max(0, Math.min(1, exactScene - (activeSceneIndex - 0.5)));

    const currentScene = SCENES[activeSceneIndex] || SCENES[0];

    // Calculate frame index within active scene range
    const [fStart, fEnd] = currentScene.frameRange;
    let frameIndex: number;

    if (currentScene.isReversed) {
      // Reversed: frame counts backwards (facing camera)
      frameIndex = Math.round(fEnd - sceneFraction * (fEnd - fStart));
    } else {
      frameIndex = Math.round(fStart + sceneFraction * (fEnd - fStart));
    }

    frameIndex = Math.max(0, Math.min(79, frameIndex));

    const state = {
      progress: clampedProgress,
      activeSceneIndex,
      activeScene: currentScene,
      frameIndex,
    };

    this.listeners.forEach((cb) => cb(state));
  }

  subscribe(callback: ScrollCallback) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  scrollToScene(index: number) {
    if (!this.lenis || this.sceneTransitionLocked || index < 0 || index >= SCENES.length) return;
    this.sceneTransitionLocked = true;
    const panel = document.querySelector<HTMLElement>(`[data-scene-index="${index}"]`);
    if (panel) panel.scrollTop = 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = (index / (SCENES.length - 1)) * maxScroll;
    this.lenis.scrollTo(targetY, {
      duration: 1.25,
      lock: true,
      onComplete: () => {
        this.sceneTransitionLocked = false;
      },
    });
  }

  getLenis() {
    return this.lenis;
  }

  destroy() {
    if (this.tickerCallback) {
      gsap.ticker.remove(this.tickerCallback);
      this.tickerCallback = null;
    }
    this.lenis?.destroy();
    this.lenis = null;
    this.sceneTransitionLocked = false;
    this.listeners.clear();
  }
}

export const director = new DirectorEngine();
