import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SHA256Frame } from '../../algorithms/encryption/sha256';
import '../../styles/HashVisualizer.css';

interface Props {
  frame: SHA256Frame | null;
}

export const HashVisualizer = ({ frame }: Props) => {
  const wListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wListRef.current && frame && frame.currentWIdx >= 0) {
      const activeElement = wListRef.current.children[frame.currentWIdx] as HTMLElement;
      if (activeElement) {
        wListRef.current.scrollTo({
          top: activeElement.offsetTop - wListRef.current.offsetTop - 80,
          behavior: 'smooth',
        });
      }
    }
  }, [frame?.currentWIdx]);

  if (!frame) return <div className="hash-visualizer-container">Initializing...</div>;

  const { stage, round, registers, w, currentWIdx, stepDescription, finalHash } = frame;

  return (
    <div className="hash-visualizer-container">
      <div className="hash-dashboard-layout">
        
        {/* LEFT AND CENTER: Registers and Core */}
        <div className="hash-main-panel">
          
          {/* 8 Register Pipeline Grid */}
          <div className="registers-grid">
            {Object.entries(registers).map(([name, val]) => (
              <motion.div 
                key={name}
                className={`register-card ${stage === 'compression' && currentWIdx % 8 === name.charCodeAt(0) % 8 ? 'active-reg' : ''}`}
                layout
              >
                <span className="reg-name">{name.toUpperCase()}</span>
                <AnimatePresence mode="popLayout">
                  <motion.span 
                    key={val}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="reg-val"
                  >
                    {val}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Central Compression Core */}
          <div className="hash-core-stage">
            <div className="core-circle-container">
              <motion.div 
                className="core-pulse-ring"
                animate={stage === 'compression' ? { rotate: 360 } : {}}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              />
              <div className="core-display">
                <span className="core-title">ROUND</span>
                <span className="core-counter">{round} / 64</span>
                <span className="core-subtext">{stage.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Vertical Scrolling Message Schedule (W) */}
        <div className="w-schedule-panel">
          <span className="panel-subtitle">Message Schedule (W_t)</span>
          <div className="w-list-scroll" ref={wListRef}>
            {w.map((wVal, idx) => {
              const isActive = idx === currentWIdx;
              return (
                <div 
                  key={`w-${idx}`} 
                  className={`w-item ${isActive ? 'active-w' : ''}`}
                >
                  <span className="w-index">W[{String(idx).padStart(2, '0')}]</span>
                  <span className="w-value">{wVal}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* FINAL HASH BANNER */}
      {stage === 'final' && finalHash && (
        <motion.div 
          className="final-hash-banner"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span className="banner-title">FINAL SHA-256 OUTPUT</span>
          <div className="hash-string-box">{finalHash}</div>
        </motion.div>
      )}

      {/* Cyber Terminal Log */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; SHA-256 Crypt Core:</span> {stepDescription}
      </div>
    </div>
  );
};
