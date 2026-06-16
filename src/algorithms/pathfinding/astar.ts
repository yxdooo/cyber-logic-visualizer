export type CellType = 'empty' | 'wall' | 'start' | 'end' | 'open' | 'closed' | 'path';

export interface GridCell {
  row: number;
  col: number;
  type: CellType;
  f: number;
  g: number;
  h: number;
  parent?: GridCell;
}

export interface PathfindingFrame {
  grid: GridCell[][];
  currentCell: { row: number; col: number } | null;
  stepDescription: string;
  isPathFound: boolean;
}

export function generateAStarFrames(gridSize: number = 10, heuristicType: 'manhattan' | 'euclidean' = 'manhattan'): PathfindingFrame[] {
  // Initialize Grid
  const grid: GridCell[][] = Array.from({ length: gridSize }, (_, r) => 
    Array.from({ length: gridSize }, (_, c) => ({
      row: r, col: c, type: 'empty', f: Infinity, g: Infinity, h: 0
    }))
  );
  
  // Set Start and End
  const startNode = grid[0][0];
  const endNode = grid[gridSize - 1][gridSize - 1];
  
  startNode.type = 'start';
  startNode.g = 0;
  endNode.type = 'end';

  // Add some random walls (approx 25%)
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if ((r === 0 && c === 0) || (r === gridSize - 1 && c === gridSize - 1)) continue;
      if (Math.random() < 0.25) {
        grid[r][c].type = 'wall';
      }
    }
  }

  const frames: PathfindingFrame[] = [];
  
  // Helper to deep copy grid state for each frame
  const cloneGrid = (currentGrid: GridCell[][]): GridCell[][] => {
    return currentGrid.map(row => row.map(cell => ({ ...cell })));
  };

  const getHeuristic = (a: GridCell, b: GridCell) => {
    const dx = Math.abs(a.col - b.col);
    const dy = Math.abs(a.row - b.row);
    return heuristicType === 'manhattan' ? dx + dy : Math.sqrt(dx * dx + dy * dy);
  };

  const openSet: GridCell[] = [startNode];
  const closedSet = new Set<string>();

  startNode.h = getHeuristic(startNode, endNode);
  startNode.f = startNode.g + startNode.h;

  frames.push({
    grid: cloneGrid(grid),
    currentCell: null,
    stepDescription: `Starting A* Pathfinding (${heuristicType} distance)...`,
    isPathFound: false
  });

  const getNeighbors = (cell: GridCell): GridCell[] => {
    const neighbors: GridCell[] = [];
    const { row, col } = cell;
    if (row > 0) neighbors.push(grid[row - 1][col]);
    if (row < gridSize - 1) neighbors.push(grid[row + 1][col]);
    if (col > 0) neighbors.push(grid[row][col - 1]);
    if (col < gridSize - 1) neighbors.push(grid[row][col + 1]);
    return neighbors;
  };

  let pathFound = false;

  while (openSet.length > 0) {
    let currentIndex = 0;
    for (let i = 0; i < openSet.length; i++) {
      if (openSet[i].f < openSet[currentIndex].f) currentIndex = i;
    }
    
    const current = openSet[currentIndex];

    // Check if reached end
    if (current.row === endNode.row && current.col === endNode.col) {
      pathFound = true;
      break;
    }

    openSet.splice(currentIndex, 1);
    closedSet.add(`${current.row},${current.col}`);

    // Update cell types for visualization, avoiding overriding start/end
    if (current !== startNode && current !== endNode) {
      current.type = 'closed';
    }

    const neighbors = getNeighbors(current);
    for (const neighbor of neighbors) {
      if (closedSet.has(`${neighbor.row},${neighbor.col}`) || neighbor.type === 'wall') continue;

      const tentativeG = current.g + 1;
      
      if (tentativeG < neighbor.g) {
        neighbor.parent = current;
        neighbor.g = tentativeG;
        neighbor.h = getHeuristic(neighbor, endNode);
        neighbor.f = neighbor.g + neighbor.h;
        
        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor);
          if (neighbor !== startNode && neighbor !== endNode) {
            neighbor.type = 'open';
          }
        }
      }
    }

    frames.push({
      grid: cloneGrid(grid),
      currentCell: { row: current.row, col: current.col },
      stepDescription: `Evaluating cell (${current.row}, ${current.col}). F-Score: ${current.f.toFixed(1)}`,
      isPathFound: false
    });
  }

  // Reconstruct path if found
  if (pathFound) {
    let temp: GridCell | undefined = endNode.parent;
    while (temp && temp !== startNode) {
      temp.type = 'path';
      temp = temp.parent;
    }
    frames.push({
      grid: cloneGrid(grid),
      currentCell: null,
      stepDescription: "Path found successfully!",
      isPathFound: true
    });
  } else {
    frames.push({
      grid: cloneGrid(grid),
      currentCell: null,
      stepDescription: "Search exhausted. No valid path exists.",
      isPathFound: false
    });
  }

  return frames;
}
