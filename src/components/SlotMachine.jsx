import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SlotMachine = ({ isSpinning, results, allStudents }) => {
  const [displayNames, setDisplayNames] = useState([]);

  useEffect(() => {
    let interval;
    if (isSpinning) {
      // Show random names rapidly while spinning
      interval = setInterval(() => {
        const count = results.length || 1;
        const randoms = Array.from({ length: count }, () => {
          return allStudents[Math.floor(Math.random() * allStudents.length)] || '?';
        });
        setDisplayNames(randoms);
      }, 100);
    } else {
      // Show final results when stopped
      if (results.length > 0) {
        setDisplayNames(results);
      } else {
        setDisplayNames([]);
      }
    }

    return () => clearInterval(interval);
  }, [isSpinning, results, allStudents]);

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '1rem',
      justifyContent: 'center',
      minHeight: '150px',
      padding: '2rem',
      background: 'rgba(0,0,0,0.4)',
      borderRadius: '16px',
      border: '2px solid var(--neon-cyan-dim)',
      boxShadow: 'inset 0 0 20px rgba(102, 252, 241, 0.1)',
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      {displayNames.length === 0 && !isSpinning ? (
        <h2 style={{ color: 'gray', alignSelf: 'center' }}>발표자를 추출해주세요.</h2>
      ) : (
        <AnimatePresence>
          {displayNames.map((name, idx) => (
            <motion.div
              key={isSpinning ? `spin-${idx}-${name}` : `result-${idx}-${name}`}
              initial={isSpinning ? { opacity: 0.5, y: -20 } : { opacity: 0, scale: 0.5, rotateX: 90 }}
              animate={isSpinning ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1, rotateX: 0 }}
              exit={isSpinning ? { opacity: 0.5, y: 20 } : {}}
              transition={{ duration: isSpinning ? 0.1 : 0.5, type: 'spring' }}
              style={{
                background: 'var(--panel-bg)',
                border: '2px solid var(--neon-cyan)',
                borderRadius: '12px',
                padding: '1.5rem 2rem',
                fontSize: '2rem',
                fontWeight: 'bold',
                color: 'var(--text-light)',
                boxShadow: isSpinning ? 'none' : '0 0 15px var(--neon-cyan)',
                textShadow: '0 0 5px var(--neon-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '150px'
              }}
            >
              {name}
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
};

export default SlotMachine;
