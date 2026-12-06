import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [state, setState] = useState(''); // '', 'button', 'image', 'magnetic'
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
      setEnabled(false);
      return;
    }
    const dot = dotRef.current;
    const ring = ringRef.current;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    const onMove = e => {
      let tx = e.clientX;
      let ty = e.clientY;

      // Magnetic snap: pull 8% toward center of magnetic/hover targets
      const target = e.target.closest?.('[data-magnetic], [data-cursor]');
      if (target) {
        const r = target.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        tx = tx * 0.92 + cx * 0.08;
        ty = ty * 0.92 + cy * 0.08;
      }
      mx = tx;
      my = ty;

      if (dot) {
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }

      const labelEl = e.target.closest?.('[data-cursor]');
      setLabel(labelEl ? labelEl.getAttribute('data-cursor') : '');

      const isMagnetic = e.target.closest?.('[data-magnetic]');
      const isImage = e.target.closest?.('.p-card__image, .cat, .coll-card, .horizontal-card');
      const isButton = e.target.closest?.('a, button, [role="button"]');

      if (isMagnetic) setState('magnetic');
      else if (isImage) setState('image');
      else if (isButton) setState('button');
      else setState('');
    };

    let raf;
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring) {
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        className={`cursor-dot ${label ? 'is-active' : ''}`}
        ref={dotRef}
        aria-hidden="true"
      >
        {label && <span className="cursor-label">{label}</span>}
      </div>
      <div
        className={`cursor-ring ${label ? 'is-active' : ''} ${state ? `is-${state}` : ''}`}
        ref={ringRef}
        aria-hidden="true"
      />
    </>
  );
}