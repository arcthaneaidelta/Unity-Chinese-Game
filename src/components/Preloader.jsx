import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 400); // Wait for fade out
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible && false) return null; // handled by parent, but we animate out

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'var(--bg-paper)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      <svg width="80" height="80" viewBox="0 0 100 100" style={{ marginBottom: 24 }}>
        <motion.path
          d="M 20 20 L 80 20 M 50 20 L 50 80 M 20 50 L 80 50 M 20 80 L 80 80"
          stroke="var(--jade-700)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </svg>
      <div style={{ width: 120, height: 1, backgroundColor: 'var(--line)', overflow: 'hidden' }}>
        <motion.div
          style={{ width: '100%', height: '100%', backgroundColor: 'var(--jade-700)' }}
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
