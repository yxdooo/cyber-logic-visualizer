import type { PathfindingFrame } from '../../algorithms/pathfinding/astar';
import '../../styles/GridVisualizer.css';

interface Props {
  frame: PathfindingFrame | null;
  onToggleWall?: (row: number, col: number) => void;
}

export const GridVisualizer = ({ frame, onToggleWall }: Props) => {
  if (!frame) return <div className="grid-visualizer-container">Initializing...</div>;

  const { grid, currentCell, stepDescription } = frame;

  return (
    <div className="grid-visualizer-container">
      {/* 2D Matrix Area */}
      <div 
        className="grid-matrix" 
        style={{ 
          gridTemplateRows: `repeat(${grid.length}, 1fr)`,
          gridTemplateColumns: `repeat(${grid[0]?.length || 0}, 1fr)` 
        }}
      >
        {grid.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const isCurrent = currentCell?.row === rIdx && currentCell?.col === cIdx;
            
            return (
              <div
                key={`cell-${rIdx}-${cIdx}`}
                className={`grid-cell ${cell.type} ${isCurrent ? 'current-inspect' : ''}`}
                onClick={() => onToggleWall?.(rIdx, cIdx)}
                title={`F:${cell.f} (G:${cell.g} + H:${cell.h})`}
              >
                {(cell.type === 'start' || cell.type === 'end') && (
                  <span className="cell-icon">{cell.type === 'start' ? 'S' : 'E'}</span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Cyber Terminal Log */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; A* Engine:</span> {stepDescription}
      </div>
    </div>
  );
};
