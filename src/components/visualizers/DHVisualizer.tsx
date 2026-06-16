import { motion } from 'framer-motion';
import type { DHFrame } from '../../algorithms/networking/diffieHellman';
import '../../styles/DHVisualizer.css';

interface Props {
  frame: DHFrame | null;
}

export const DHVisualizer = ({ frame }: Props) => {
  if (!frame) return <div className="dh-visualizer-container">Initializing...</div>;

  const { stage, p, g, alicePrivate, bobPrivate, alicePublic, bobPublic, aliceShared, bobShared, aliceColor, bobColor, stepDescription } = frame;

  return (
    <div className="dh-visualizer-container">
      <div className="dh-grid">
        
        {/* ALICE TERMINAL */}
        <motion.div 
          className={`terminal-node alice ${stage === 'final_key' ? 'secured' : ''}`}
          animate={{ borderColor: aliceColor }}
          style={{ boxShadow: `0 0 15px ${aliceColor}33` }}
        >
          <div className="terminal-header">ALICE_CORE</div>
          <div className="terminal-body">
            <div className="data-row"><span>Private Key (a):</span> <span className="secure-text">{alicePrivate || '?'}</span></div>
            <div className="data-row"><span>Computed Mix (A):</span> <span>{alicePublic || '?'}</span></div>
            <div className="data-row shared-row"><span>Shared Secret:</span> <strong>{aliceShared || '?'}</strong></div>
            <div className="color-preview-box" style={{ backgroundColor: aliceColor }}>COLOR MIX</div>
          </div>
        </motion.div>

        {/* NEON PIPELINE AND COMMON PARAMS */}
        <div className="dh-pipeline-center">
          <div className="common-parameters">
            <span className="param-title">COMMON PARAMS</span>
            <span className="param-val">G: {g} | P: {p}</span>
          </div>
          <div className={`pipeline-shaft ${stage === 'exchange' ? 'flowing' : ''}`}>
            {stage === 'exchange' && <motion.div className="data-pulse" animate={{ x: [-100, 100] }} transition={{ repeat: Infinity, duration: 1.5 }} />}
          </div>
        </div>

        {/* BOB TERMINAL */}
        <motion.div 
          className={`terminal-node bob ${stage === 'final_key' ? 'secured' : ''}`}
          animate={{ borderColor: bobColor }}
          style={{ boxShadow: `0 0 15px ${bobColor}33` }}
        >
          <div className="terminal-header">BOB_CORE</div>
          <div className="terminal-body">
            <div className="data-row"><span>Private Key (b):</span> <span className="secure-text">{bobPrivate || '?'}</span></div>
            <div className="data-row"><span>Computed Mix (B):</span> <span>{bobPublic || '?'}</span></div>
            <div className="data-row shared-row"><span>Shared Secret:</span> <strong>{bobShared || '?'}</strong></div>
            <div className="color-preview-box" style={{ backgroundColor: bobColor }}>COLOR MIX</div>
          </div>
        </motion.div>

      </div>

      {/* Cyber Terminal Log */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; DH Exchange:</span> {stepDescription}
      </div>
    </div>
  );
};
