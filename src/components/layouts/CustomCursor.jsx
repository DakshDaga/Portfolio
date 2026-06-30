import { useEffect, useRef, useState } from 'react';
import { isTouchDevice } from '@/utils';

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorState, setCursorState] = useState('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouchDevice()) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      rafId = requestAnimationFrame(animate);
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const handleMouseDown = () => setCursorState('click');
    const handleMouseUp = () => setCursorState('default');

    // Interactive element detection
    const handleOver = (e) => {
      const target = e.target;
      if (target.closest('a, button, [role="button"], input, textarea, select, label')) {
        setCursorState('hover');
      } else if (target.closest('p, h1, h2, h3, h4, span')) {
        setCursorState('text');
      } else {
        setCursorState('default');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (isTouchDevice()) return null;

  const isHover = cursorState === 'hover';
  const isClick = cursorState === 'click';

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-cursor -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-300"
        style={{
          width: isClick ? 6 : 8,
          height: isClick ? 6 : 8,
          opacity: visible ? 1 : 0
        }}
        aria-hidden="true" />
      
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed z-cursor -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent transition-all duration-150"
        style={{
          width: isHover ? 40 : isClick ? 20 : 32,
          height: isHover ? 40 : isClick ? 20 : 32,
          opacity: visible ? isHover ? 0.6 : 0.35 : 0,
          background: isHover ? 'rgba(0, 230, 118, 0.08)' : 'transparent'
        }}
        aria-hidden="true" />
      
    </>);

}