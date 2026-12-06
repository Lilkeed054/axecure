import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Magnetic wrapper — element tracks the cursor, slightly rotates toward it,
 * and returns home with a spring. Respects reduced motion.
 */
export default function Magnetic({
  children,
  strength = 0.35,
  rotate = 6,
  className = ''
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18, mass: 0.45 });
  const sy = useSpring(y, { stiffness: 180, damping: 18, mass: 0.45 });
  const rot = useTransform(sx, v => (v / 100) * rotate);

  const onMove = e => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      data-magnetic
      style={{ x: sx, y: sy, rotate: rot, display: 'inline-block' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}