import { motion } from 'framer-motion';
import type { EncryptionFrame, CharBitState } from '../../algorithms/encryption/xorCipher';
import '../../styles/StringVisualizer.css';

interface Props {
  frame: EncryptionFrame | null;
}

export const StringVisualizer = ({ frame }: Props) => {
  if (!frame) return <div className="string-visualizer-container">Initializing...</div>;

  const { inputChars, keyChars, resultChars, stepDescription } = frame;

  const renderBitRow = (chars: CharBitState[], title: string, typeClass: string) => (
    <div className="crypto-row-container">
      <span className="row-title">{title}</span>
      <div className="crypto-row">
        {chars.map((item) => {
          let statusClass = "";
          if (item.isProcessing) statusClass = "processing";
          else if (item.isXorDone) statusClass = "done";

          return (
            <motion.div
              key={item.id}
              layout
              className={`crypto-box ${typeClass} ${statusClass}`}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <div className="char-display">{item.char}</div>
              <div className="binary-display">
                {item.binary.split('').map((bit, bIdx) => (
                  <span key={bIdx} className={`bit-${bit}`}>{bit}</span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="string-visualizer-container">
      {renderBitRow(inputChars, "INPUT (Plaintext)", "input-box")}
      <div className="crypto-operator">⊕ XOR MASK</div>
      {renderBitRow(keyChars, "KEY", "key-box")}
      <div className="crypto-operator">= RESULT</div>
      {renderBitRow(resultChars, "OUTPUT (Ciphertext)", "result-box")}

      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt;</span> {stepDescription}
      </div>
    </div>
  );
};
