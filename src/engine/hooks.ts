import { useState, useEffect, useRef, useCallback } from 'react';
import { director, SCENES } from './director';

export function useScrollDirector() {
  const [directorState, setDirectorState] = useState({
    progress: 0,
    activeSceneIndex: 0,
    activeScene: SCENES[0],
    frameIndex: 0,
  });

  useEffect(() => {
    director.init();

    const unsubscribe = director.subscribe((state) => {
      setDirectorState(state);
    });

    return () => {
      unsubscribe();
      director.destroy();
    };
  }, []);

  return directorState;
}

export function useWindowDimensions() {
  const [dims, setDims] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
    isMobile: typeof window !== 'undefined' ? window.innerWidth <= 768 : false,
  });

  useEffect(() => {
    const handleResize = () => {
      setDims({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth <= 768,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return dims;
}

export function useMouseTilt<T extends HTMLElement>(maxTilt: number = 15) {
  const ref = useRef<T | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    setTilt({
      rotateX: -normY * maxTilt,
      rotateY: normX * maxTilt,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    });
  }, [maxTilt]);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return { ref, ...tilt };
}
