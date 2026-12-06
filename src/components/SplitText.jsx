import React from 'react';
import { motion } from 'framer-motion';

export default function SplitText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.05,
  once = true
}) {
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="split-word">
          <motion.span
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once }}
            transition={{
              duration: 0.9,
              delay: delay + i * stagger,
              ease: [0.77, 0, 0.175, 1]
            }}
            style={{ display: 'inline-block', overflow: 'hidden' }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}