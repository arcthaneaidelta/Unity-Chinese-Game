import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const characters = ['学', '生', '汉', '字', '老', '师', '中', '文'];

  return (
    <section className="hero-section" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      
      {/* Background blobs */}
      <div className="blobs-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Parallax Characters */}
      <div className="parallax-bg">
        {characters.map((char, i) => (
          <motion.div 
            key={i} 
            className="bg-char chinese-serif"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 100 + 100}px`
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.02, 0.04, 0.02]
            }}
            transition={{
              duration: 20 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {char}
          </motion.div>
        ))}
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '800px' }}
        >
          <h1 style={{ marginBottom: '24px' }}>
            Your Mahjong template, reimagined as an HSK learning tool.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--ink-600)', marginBottom: '40px', maxWidth: '600px' }}>
            Cumulative vocabulary pooling, dynamic tile text generation, and a fully playable concept—ready for iOS handoff.
          </p>

          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#demo" className="btn-primary">
              Try the live demo <ArrowDown size={18} />
            </a>
            <a href="#how-it-works" className="btn-ghost">
              See how it works
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bobbing arrow */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--jade-700)'
        }}
      >
        <ArrowDown size={24} opacity={0.6} />
      </motion.div>
    </section>
  );
}
