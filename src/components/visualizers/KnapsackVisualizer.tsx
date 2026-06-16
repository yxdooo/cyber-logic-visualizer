import '../../styles/KnapsackVisualizer.css';
import type { KnapsackFrame } from '../../algorithms/optimization/knapsack';

export const KnapsackVisualizer = ({ frame }: { frame: KnapsackFrame }) => {
  const { matrix, currentItemIndex, currentCapacity, selectedItemIds, decision } = frame;

  return (
    <div className="knapsack-container">
      <div className="dp-matrix-container">
        {/* Table Headers for Capacity */}
        <div className="dp-matrix-headers">
          <div className="header-cell corner">W</div>
          {matrix[0] && matrix[0].map((_, cIdx) => (
            <div key={cIdx} className="header-cell">{cIdx}</div>
          ))}
        </div>

        <div className="dp-matrix">
          {matrix.map((row, rIdx) => (
            <div key={rIdx} className="matrix-row">
              {/* Row Header for Item Index */}
              <div className="header-cell item-header">i={rIdx}</div>
              {row.map((cell, cIdx) => {
                const isProcessing = rIdx === currentItemIndex && cIdx === currentCapacity;
                const isFilled = rIdx < currentItemIndex || (rIdx === currentItemIndex && cIdx <= currentCapacity);
                
                return (
                  <div 
                    key={cIdx} 
                    className={`matrix-cell ${isProcessing ? 'active-cell' : ''} ${isFilled ? 'filled-cell' : ''}`}
                  >
                    {cell}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {decision === 'done' && selectedItemIds.length > 0 && (
        <div className="selected-items-panel">
          <h4>Selected Items</h4>
          <div className="items-list">
            {selectedItemIds.map(id => (
              <span key={id} className="selected-item-badge">Item ID: {id}</span>
            ))}
          </div>
        </div>
      )}
      
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; DP Solver:</span> {frame.stepDescription}
      </div>
    </div>
  );
};
