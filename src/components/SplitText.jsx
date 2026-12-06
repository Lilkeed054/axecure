import React from 'react';
import { motion } from 'framer-motion';

/**
 * SplitText — reveals text with mask (overflow hidden per word/char).
 *
 * - word-level by default (clean, safe on long copy)
 * - `chars` mode: per-character stagger with optional rotation
 * - respects `prefers-reduced-motion` via Framer's built-in
 */
export default function SplitText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.05,
  once = true,
  chars = false,
  rotate = 6
}) {
  const Tag = as;
  const words = text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-block' }}>
          <span
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom'
            }}
          >
            {chars ? (
              Array.from(word).map((ch, ci) => (
                <motion.span
                  key={ci}
                  initial={{ y: '110%', opacity: 0, rotate }}
                  whileInView={{ y: '0%', opacity: 1, rotate: 0 }}
                  viewport={{ once }}
                  transition={{
                    duration: 0.9,
                    delay: delay + (wi * 3 + ci) * stagger,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  style={{ display: 'inline-block', willChange: 'transform, opacity' }}
                >
                  {ch}
                </motion.span>
              ))
            ) : (
              <motion.span
                initial={{ y: '110%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once }}
                transition={{
                  duration: 0.9,
                  delay: delay + wi * stagger,
                  ease: [0.16, 1, 0.3, 1]
                }}
                style={{ display: 'inline-block', willChange: 'transform, opacity' }}
              >
                {word}
              </motion.span>
            )}
          </span>
          {wi < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  );
}