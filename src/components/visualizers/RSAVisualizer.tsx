import { motion } from 'framer-motion';
import type { RSAFrame } from '../../algorithms/encryption/rsa';
import '../../styles/RSAVisualizer.css';

interface Props {
  frame: RSAFrame | null;
}

export const RSAVisualizer = ({ frame }: Props) => {
  if (!frame) return <div className="rsa-container">Initializing...</div>;

  const { stage, p, q, n, e, d, m, c, decryptedM, stepDescription } = frame;

  return (
    <div className="rsa-container">
      {/* Key Forge Module */}
      <motion.div 
        className={`rsa-module key-forge ${stage === 'generating' ? 'active' : ''}`}
        animate={{
          boxShadow: stage === 'generating' ? '0 0 20px rgba(96, 165, 250, 0.6)' : '0 0 0px rgba(96, 165, 250, 0)',
          borderColor: stage === 'generating' ? '#60a5fa' : 'rgba(255, 255, 255, 0.1)'
        }}
      >
        <h3>1. Key Forge</h3>
        <div className="math-grid">
          <span className="math-item">p: {p}</span> 
          <span className="math-item">q: {q}</span> 
          <span className="math-item highlight">n: {n.toString()}</span>
          <span className="key-highlight public">Public Key (e): {e.toString()}</span>
          <span className="key-highlight private">Private Key (d): {d.toString()}</span>
        </div>
      </motion.div>

      {/* Pipeline 1 */}
      <div className="pipeline-container">
        <div className="pipeline-line"></div>
        {stage === 'encrypting' && (
          <motion.div 
            className="pipeline-flow encrypt-flow"
            initial={{ top: '-100%' }}
            animate={{ top: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        )}
      </div>

      {/* Cipher Zones (Encrypt / Decrypt) */}
      <div className="cipher-zones">
        {/* Encryption Zone */}
        <motion.div 
          className={`zone encryption-zone ${stage === 'encrypting' ? 'active' : ''}`}
          animate={{
            boxShadow: stage === 'encrypting' ? '0 0 20px rgba(245, 158, 11, 0.6)' : '0 0 0px rgba(245, 158, 11, 0)',
            borderColor: stage === 'encrypting' ? '#f59e0b' : 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h4>2. Encryption</h4>
          <div className="math-formula">M<sup>e</sup> mod n = C</div>
          <p className="cipher-result">
            M: {m.toString()} <span className="arrow">→</span> <strong className="encrypted-text">C: {c.toString()}</strong>
          </p>
        </motion.div>
        
        {/* Pipeline 2 (Horizontal/Vertical depending on layout) */}
        <div className="pipeline-horizontal">
           {stage === 'decrypting' && (
             <motion.div 
              className="pipeline-flow decrypt-flow"
              initial={{ left: '-100%' }}
              animate={{ left: '100%' }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            />
           )}
        </div>

        {/* Decryption Zone */}
        <motion.div 
          className={`zone decryption-zone ${stage === 'decrypting' ? 'active' : ''}`}
          animate={{
            boxShadow: stage === 'decrypting' ? '0 0 20px rgba(34, 197, 94, 0.6)' : '0 0 0px rgba(34, 197, 94, 0)',
            borderColor: stage === 'decrypting' ? '#22c55e' : 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <h4>3. Decryption</h4>
          <div className="math-formula">C<sup>d</sup> mod n = M</div>
          <p className="cipher-result">
            C: {c.toString()} <span className="arrow">→</span> <strong className="decrypted-text">M: {decryptedM.toString()}</strong>
          </p>
        </motion.div>
      </div>
      
      {/* Terminal Log */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; RSA Core:</span> {stepDescription}
      </div>
    </div>
  );
};
