import { motion } from 'framer-motion';
import type { PerceptronFrame } from '../../algorithms/ai/perceptron';
import '../../styles/PerceptronVisualizer.css';

interface Props {
  frame: PerceptronFrame;
}

export const PerceptronVisualizer = ({ frame }: Props) => {
  const { epoch, points, w1, w2, bias, currentPointIndex, errorCount, stepDescription, isTrained } = frame;

  // w1*x + w2*y + bias = 0 denkleminden grafik için sınır noktalarını hesaplama (y = (-w1*x - bias) / w2)
  const getLineCoordinates = () => {
    if (w2 === 0) return { x1: 0, y1: 0, x2: 0, y2: 0 };
    const yAtX0 = (-bias) / w2;
    const yAtX100 = (-w1 * 100 - bias) / w2;
    // SVG koordinat düzlemi (0-100) için eşleme
    return { x1: 0, y1: 100 - yAtX0, x2: 100, y2: 100 - yAtX100 };
  };

  const lineCoords = getLineCoordinates();

  return (
    <div className="perceptron-visualizer-container">
      <div className="perceptron-dashboard">
        
        {/* SOL: 2D KARTEZYEN DÜZLEM */}
        <div className="plot-area">
          <svg className="perceptron-svg" viewBox="0 0 100 100">
            {/* Izgara Çizgileri */}
            <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

            {/* HAREKETLİ KARAR ÇİZGİSİ (Decision Boundary) */}
            <motion.line
              x1={lineCoords.x1} y1={lineCoords.y1}
              x2={lineCoords.x2} y2={lineCoords.y2}
              className={`decision-line ${isTrained ? 'trained' : 'training'}`}
              animate={{ x1: lineCoords.x1, y1: lineCoords.y1, x2: lineCoords.x2, y2: lineCoords.y2 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            />

            {/* VERİ NOKTALARI */}
            {points.map((pt, idx) => {
              const isCurrent = idx === currentPointIndex;
              return (
                <g key={idx}>
                  {isCurrent && (
                    <motion.circle
                      cx={pt.x} cy={100 - pt.y} r={4}
                      className="point-pulse"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    />
                  )}
                  <circle
                    cx={pt.x} cy={100 - pt.y} r={2}
                    className={`data-point-dot ${pt.label === 1 ? 'blue-class' : 'red-class'}`}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* SAĞ: PARLAYAN NÖRON ŞEMASI */}
        <div className="neuron-schema">
          <span className="panel-subtitle">SYNAPTIC NETWORK</span>
          <div className="neuron-graph">
            <div className="inputs-column">
              <div className="neuron-input-node">X₁ (x)</div>
              <div className="neuron-input-node">X₂ (y)</div>
              <div className="neuron-input-node">Bias</div>
            </div>
            
            <div className="synapse-core">
              <motion.div 
                className={`neuron-core-circle ${isTrained ? 'stable' : 'firing'}`}
                animate={isTrained ? {} : { scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <span className="sum-symbol">∑</span>
              </motion.div>
            </div>
          </div>
          
          <div className="weights-monitor">
            <div>W₁: <span className="weight-val">{w1.toFixed(3)}</span></div>
            <div>W₂: <span className="weight-val">{w2.toFixed(3)}</span></div>
            <div>Bias: <span className="weight-val">{bias.toFixed(3)}</span></div>
          </div>
        </div>

      </div>

      {/* Siber Terminal Günlüğü */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; Epoch {epoch} | Errors: {errorCount} -</span> {stepDescription}
      </div>
    </div>
  );
};
