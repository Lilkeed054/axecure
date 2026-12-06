import React, { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

export default function Counter({ to = 100, suffix = '', prefix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const value = useMotionValue(0);
  const spring = useSpring(value, {
    damping: 40,
    stiffness: 100,
    restDelta: 0.5
  });

  useEffect(() => {
    if (inView) value.set(to);
  }, [inView, to, value]);

  useEffect(() => {
    const unsub = spring.on('change', v => {
      if (ref.current) {
        ref.current.textContent = prefix + Math.round(v) + suffix;
      }
    });
    return () => unsub();
  }, [spring, prefix, suffix]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}