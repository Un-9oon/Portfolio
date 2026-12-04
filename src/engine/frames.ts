export interface FrameMetadata {
  index: number;
  sourceFrame: number;
  filename: string;
  bbox: [number, number, number, number];
  cx: number;
  cy: number;
}

export interface FrameManifest {
  frameCount: number;
  lgWidth: number;
  lgHeight: number;
  smWidth: number;
  smHeight: number;
  shots: Record<string, { start: number; end: number; label: string; reversed?: boolean }>;
  frames: FrameMetadata[];
}

class FrameManager {
  private manifest: FrameManifest | null = null;
  private imageCache: Map<number, HTMLImageElement> = new Map();
  private isMobile: boolean = false;
  private loadedCount: number = 0;
  private totalFrames: number = 80;

  async init(onProgress?: (loaded: number, total: number) => void): Promise<void> {
    if (typeof window === 'undefined') return;

    this.isMobile = window.innerWidth <= 768;

    try {
      const resp = await fetch('./frames/manifest.json');
      if (resp.ok) {
        this.manifest = await resp.json();
        this.totalFrames = this.manifest?.frameCount || 80;
      }
    } catch (e) {
      console.warn('Using default frame fallback manifest', e);
    }

    // Preload critical hero & about frames first (first 30 frames), then the rest in background
    const folder = this.isMobile ? 'sm' : 'lg';

    // Prioritized preload
    const preloadFrame = (i: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        const padIndex = String(i).padStart(3, '0');
        img.src = `./frames/${folder}/f${padIndex}.webp`;
        img.onload = () => {
          this.imageCache.set(i, img);
          this.loadedCount++;
          if (onProgress) onProgress(this.loadedCount, this.totalFrames);
          resolve();
        };
        img.onerror = () => {
          // If frame failed, resolve anyway
          this.loadedCount++;
          if (onProgress) onProgress(this.loadedCount, this.totalFrames);
          resolve();
        };
      });
    };

    // Phase 1: Load first 20 frames immediately for instant rendering
    const phase1 = [];
    for (let i = 0; i < Math.min(20, this.totalFrames); i++) {
      phase1.push(preloadFrame(i));
    }
    await Promise.all(phase1);

    // Phase 2: Stream remaining frames asynchronously
    for (let i = 20; i < this.totalFrames; i++) {
      preloadFrame(i);
    }
  }

  getImage(index: number): HTMLImageElement | undefined {
    return this.imageCache.get(index);
  }

  getFrameMeta(index: number): FrameMetadata | undefined {
    return this.manifest?.frames[index];
  }

  getManifest(): FrameManifest | null {
    return this.manifest;
  }

  isLoaded(): boolean {
    return this.imageCache.size > 0;
  }
}

export const frameManager = new FrameManager();
