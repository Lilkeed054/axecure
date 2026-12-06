import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

export default function Marquee({ children, baseSpeed = 80, className = '' }) {
  const x = useMotionValue(0);
  const firstGroupRef = useRef(null);
  const [width, setWidth] = useState(0);
  const scrollVelocity = useRef(0);
  const lastScroll = useRef(0);

  // Measure group width
  useEffect(() => {
    if (!firstGroupRef.current) return;
    const measure = () => {
      setWidth(firstGroupRef.current?.offsetWidth || 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(firstGroupRef.current);
    return () => ro.disconnect();
  }, [children]);

  // Track raw scroll velocity (no re-renders)
  useEffect(() => {
    lastScroll.current = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      scrollVelocity.current = now - lastScroll.current;
      lastScroll.current = now;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useAnimationFrame((_, delta) => {
    if (!width) return;
    // Decay scroll velocity toward zero
    scrollVelocity.current *= 0.9;
    // Effective speed = base + boost from scroll
    const boost = Math.abs(scrollVelocity.current) * 0.4;
    const move = ((baseSpeed + boost) * delta) / 1000;
    let next = x.get() - move;
    if (next <= -width) next += width;
    x.set(next);
  });

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <motion.div className="marquee__inner" style={{ x }}>
        <div className="marquee__group" ref={firstGroupRef}>{children}</div>
        <div className="marquee__group">{children}</div>
      </motion.div>
    </div>
  );
}