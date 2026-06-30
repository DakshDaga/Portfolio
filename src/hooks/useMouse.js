import { useState, useEffect, useRef } from 'react';
import { isTouchDevice } from '@/utils';

export function useMouse() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const timeout = useRef();

  useEffect(() => {
    if (isTouchDevice()) return;

    const handleMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
      setIsMoving(true);
      clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setIsMoving(false), 150);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      clearTimeout(timeout.current);
    };
  }, []);

  return { mouse, isMoving };
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

export function useParallax(strength = 20) {
  const ref = useRef(null);
  const { mouse } = useMouse();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const el = ref.current;
    const { innerWidth, innerHeight } = window;
    const x = (mouse.x / innerWidth - 0.5) * strength;
    const y = (mouse.y / innerHeight - 0.5) * strength;

    el.style.transform = `translate(${x}px, ${y}px)`;
  }, [mouse, strength, reducedMotion]);

  return ref;
}