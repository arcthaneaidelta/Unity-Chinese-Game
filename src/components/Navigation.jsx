import { motion } from 'framer-motion';

export default function Navigation() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(247, 243, 234, 0.9)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--line)',
        padding: '16px 24px',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontFamily: 'Fraunces', fontSize: '20px', fontWeight: 500, letterSpacing: '-0.01em' }}>
          汉字麻将 <span style={{ color: 'var(--ink-600)', fontSize: '16px', marginLeft: 8, fontFamily: 'Inter' }}>HSK Mahjong</span>
        </div>
        <a href="#demo" className="btn-ghost" style={{ fontSize: '14px' }}>Try the Demo</a>
      </div>
    </motion.nav>
  );
}
