
import type { LSystemFrame } from '../../algorithms/math/lsystem';

interface Props {
  frame: LSystemFrame | null;
}

export const LSystemVisualizer = ({ frame }: Props) => {
  if (!frame) return <div className="visualizer-container">Initializing L-System...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '20px' }}>
      <svg 
        viewBox="0 0 600 400" 
        style={{ 
          width: '100%', 
          height: 'auto', 
          background: 'rgba(15, 23, 42, 0.6)', 
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.05)'
        }}
      >
        {frame.lines.map((line, idx) => (
          <line
            key={idx}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={line.color}
            strokeWidth={1.5}
            strokeLinecap="round"
            opacity={0.8}
          />
        ))}
      </svg>
      
      <div style={{ width: '100%', background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '8px', color: '#e2e8f0', fontFamily: 'monospace', fontSize: '0.9rem' }}>
        <div style={{ color: '#38bdf8', marginBottom: '8px', fontWeight: 'bold' }}>{frame.stepDescription}</div>
        <div style={{ wordBreak: 'break-all', opacity: 0.7 }}>String: {frame.lsystemString}</div>
      </div>
    </div>
  );
};
