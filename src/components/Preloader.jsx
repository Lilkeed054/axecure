import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onDone }) {
  const [show, setShow] = useState(
    () => sessionStorage.getItem('axecure-intro') !== 'done'
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!show) {
      onDone?.();
      return;
    }
    let p = 0;
    const int = setInterval(() => {
      p += Math.random() * 16 + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(int);
        setTimeout(() => {
          sessionStorage.setItem('axecure-intro', 'done');
          setShow(false);
          onDone?.();
        }, 400);
      }
      setProgress(Math.floor(p));
    }, 110);
    return () => clearInterval(int);
  }, [show, onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <motion.div
            className="preloader__band"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.div
            className="preloader__content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="preloader__word"
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
            >
              AXE<span className="red">CURE</span>
            </motion.h1>
            <div className="preloader__bar">
              <motion.div
                className="preloader__bar-fill"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="preloader__meta">
              <span>SS'25 CAMPAIGN</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}