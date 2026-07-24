import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HSK1 = ["你好","谢谢","老师","学生","朋友","中国","现在","名字","高兴","认识","再见","没有"];
const HSK2 = ["旅游","环境","经理","习惯","坚持","解决","突然","打算","准备","比较"];
const HSK3 = ["提高","专业","无论","任何","按照","适应","阶段","保护","竞争","矛盾"];

function getPool(level) {
  if (level === 1) return HSK1;
  if (level === 2) return [...HSK1, ...HSK2];
  return [...HSK1, ...HSK2, ...HSK3];
}

function shuffle(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

export default function TheSolution() {
  const [level, setLevel] = useState(1);
  const [pool, setPool] = useState(getPool(1));
  const [tiles, setTiles] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [isFading, setIsFading] = useState(false);

  const initBoard = (lvl) => {
    const currentPool = getPool(lvl);
    setPool(currentPool);
    
    // Pick 8 unique words
    const shuffledPool = shuffle([...currentPool]);
    const selected = shuffledPool.slice(0, 8);
    
    // Duplicate and shuffle
    const boardTiles = shuffle([...selected, ...selected]).map((word, i) => ({
      id: i,
      word
    }));
    
    setTiles(boardTiles);
    setFlipped([]);
    setMatched([]);
    setIsFading(false);
  };

  useEffect(() => {
    initBoard(level);
  }, []);

  const handleLevelChange = (newLevel) => {
    if (newLevel === level) return;
    setIsFading(true);
    setTimeout(() => {
      setLevel(newLevel);
      initBoard(newLevel);
    }, 200);
  };

  const handleTileClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (tiles[first].word === tiles[second].word) {
        setTimeout(() => {
          setMatched([...matched, first, second]);
          setFlipped([]);
        }, 400);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 700);
      }
    }
  };

  const isBoardCleared = matched.length === 16 && tiles.length > 0;

  return (
    <section id="demo" className="section" style={{ backgroundColor: 'var(--bg-paper-alt)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <h2 style={{ marginBottom: '16px' }}>Interactive Concept Demo</h2>
          <p style={{ maxWidth: '500px', margin: '0 auto' }}>Experience the cumulative vocabulary pool logic. Switch levels to instantly expand the possible word selection.</p>
        </motion.div>

        {/* Demo UI Wrapper (Phone-like on Desktop) */}
        <div style={{
          backgroundColor: 'var(--bg-paper)',
          borderRadius: '24px',
          padding: '24px',
          boxShadow: '0 12px 48px var(--shadow)',
          position: 'relative'
        }}>
          
          {/* Header Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', background: 'var(--jade-100)', padding: '4px', borderRadius: '8px' }}>
              {[1, 2, 3].map(l => (
                <button 
                  key={l}
                  onClick={() => handleLevelChange(l)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '4px',
                    fontWeight: 500,
                    backgroundColor: level === l ? 'var(--jade-700)' : 'transparent',
                    color: level === l ? '#fff' : 'var(--ink-600)',
                    transition: 'all 200ms ease'
                  }}
                >
                  HSK {l}
                </button>
              ))}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--ink-600)', fontWeight: 500 }}>
              Pool: <span style={{ color: 'var(--jade-700)' }}>{pool.length} words</span>
            </div>
          </div>

          {/* Board */}
          <motion.div 
            animate={{ opacity: isFading ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))', 
              gap: '8px',
              perspective: '1000px'
            }}
          >
            {tiles.map((tile, i) => {
              const isFlipped = flipped.includes(i) || matched.includes(i);
              const isMatched = matched.includes(i);

              return (
                <motion.div
                  key={tile.id}
                  onClick={() => handleTileClick(i)}
                  style={{
                    aspectRatio: '3/4',
                    position: 'relative',
                    cursor: isFlipped ? 'default' : 'pointer',
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
                >
                  {/* Front (Hidden) */}
                  <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    backgroundColor: 'var(--bg-panel)',
                    border: '1px solid var(--line)',
                    borderRadius: '4px',
                    backgroundImage: 'radial-gradient(var(--jade-100) 1px, transparent 1px)',
                    backgroundSize: '8px 8px'
                  }} />

                  {/* Back (Revealed text) */}
                  <motion.div 
                    style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      backfaceVisibility: 'hidden',
                      backgroundColor: 'var(--bg-panel)',
                      border: `2px solid ${isMatched ? 'var(--brass-500)' : 'var(--line)'}`,
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: 'rotateY(180deg)',
                      boxShadow: isMatched ? '0 0 12px rgba(176,141,87,0.3)' : 'none'
                    }}
                    animate={isMatched ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className="chinese-serif" style={{ fontSize: 'clamp(20px, 4vw, 24px)', color: 'var(--ink-900)' }}>
                      {tile.word}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Success State */}
          <AnimatePresence>
            {isBoardCleared && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  backgroundColor: 'rgba(247, 243, 234, 0.9)',
                  backdropFilter: 'blur(4px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '24px',
                  zIndex: 10
                }}
              >
                <h3 style={{ color: 'var(--jade-700)', marginBottom: '8px' }}>Board Cleared</h3>
                <p style={{ marginBottom: '24px' }}>8 words reviewed successfully.</p>
                <button className="btn-primary" onClick={() => initBoard(level)}>
                  Play again
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
