import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const mousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    // Hide on mobile
    if (typeof navigator !== 'undefined' && /Mobi|Android/i.test(navigator.userAgent)) {
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      const target = e.target as HTMLElement;
      const isHoverable = 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-pointer') ||
        target.closest('.cursor-hover');

      if (isHoverable) {
        cursor.classList.add('active');
        cursor.classList.remove('mix-blend-difference');
        cursor.style.backgroundColor = 'var(--color-theatre-gold)';
        cursor.style.borderColor = 'var(--color-theatre-gold)';
        cursor.style.width = '24px';
        cursor.style.height = '24px';
      } else {
        cursor.classList.remove('active');
        cursor.classList.add('mix-blend-difference');
        cursor.style.backgroundColor = 'transparent';
        cursor.style.borderColor = 'white';
        cursor.style.width = '12px';
        cursor.style.height = '12px';
      }
    };

    const updatePosition = () => {
      // Small smoothing but high responsiveness
      const ease = 0.2; 
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * ease;

      if (cursor) {
        cursor.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      requestRef.current = requestAnimationFrame(updatePosition);
    };

    const onMouseLeave = () => { if (cursor) cursor.style.opacity = '0'; };
    const onMouseEnter = () => { if (cursor) cursor.style.opacity = '1'; };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    requestRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Check for mobile again for render optimization
  if (typeof navigator !== 'undefined' && /Mobi|Android/i.test(navigator.userAgent)) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      id="custom-cursor"
      className="fixed top-0 left-0 w-3 h-3 border-2 border-white rounded-full pointer-events-none z-[9999] opacity-0 transition-all duration-150 ease-out will-change-transform mix-blend-difference"
    />
  );
}
