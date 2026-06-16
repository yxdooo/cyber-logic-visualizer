export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  from: string;
  to: string;
}

export interface GraphFrame {
  nodes: GraphNode[];
  edges: GraphEdge[];
  currentNodeId: string | null;
  visitedNodeIds: string[];
  frontierNodeIds: string[];
  stepDescription: string;
  structureType: 'queue' | 'stack';
  structureElements: string[];
}

// Generate a fixed, balanced cyber web graph with overlapping cycles
export function generateGraphData(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [
    { id: 'A', label: 'NODE-A', x: 300, y: 50 },  // Root/Start
    { id: 'B', label: 'NODE-B', x: 150, y: 130 },
    { id: 'C', label: 'NODE-C', x: 450, y: 130 },
    { id: 'D', label: 'NODE-D', x: 150, y: 250 },
    { id: 'E', label: 'NODE-E', x: 450, y: 250 },
    { id: 'F', label: 'NODE-F', x: 300, y: 180 }, // Center Hub
    { id: 'G', label: 'NODE-G', x: 300, y: 310 }  // Exit/End
  ];

  const edges: GraphEdge[] = [
    { from: 'A', to: 'B' }, { from: 'A', to: 'C' },
    { from: 'B', to: 'D' }, { from: 'B', to: 'F' },
    { from: 'C', to: 'E' }, { from: 'C', to: 'F' },
    { from: 'D', to: 'G' }, { from: 'E', to: 'G' },
    { from: 'F', to: 'G' }
  ];

  return { nodes, edges };
}

export function generateGraphTraversalFrames(
  nodes: GraphNode[],
  edges: GraphEdge[],
  mode: 'bfs' | 'dfs'
): GraphFrame[] {
  const frames: GraphFrame[] = [];
  const startNodeId = 'A';

  // Build Adjacency List
  const adjList: { [id: string]: string[] } = {};
  nodes.forEach(n => { adjList[n.id] = []; });
  edges.forEach(e => {
    adjList[e.from].push(e.to);
    // Undirected graph, so add both ways
    adjList[e.to].push(e.from); 
  });

  // Sort neighbors alphabetically for stable traversal
  Object.keys(adjList).forEach(key => {
    adjList[key].sort();
  });

  // Initial State
  const visited: string[] = [];
  const frontier: string[] = [startNodeId]; // Queue or Stack

  frames.push({
    nodes,
    edges,
    currentNodeId: null,
    visitedNodeIds: [],
    frontierNodeIds: [startNodeId],
    stepDescription: `Graph initialized. Starting traversal from NODE-A using ${mode.toUpperCase()} operational model.`,
    structureType: mode === 'bfs' ? 'queue' : 'stack',
    structureElements: [startNodeId]
  });

  while (frontier.length > 0) {
    // BFS = FIFO (shift), DFS = LIFO (pop)
    const currId = mode === 'bfs' ? frontier.shift()! : frontier.pop()!;
    
    if (visited.includes(currId)) {
      // If already visited from another branch, skip and record frame
      frames.push({
        nodes,
        edges,
        currentNodeId: currId,
        visitedNodeIds: [...visited],
        frontierNodeIds: [...frontier],
        stepDescription: `${currId} is already visited. Skipping to avoid cycles.`,
        structureType: mode === 'bfs' ? 'queue' : 'stack',
        structureElements: [...frontier]
      });
      continue;
    }

    visited.push(currId);

    // Frame: Processing node
    frames.push({
      nodes,
      edges,
      currentNodeId: currId,
      visitedNodeIds: [...visited],
      frontierNodeIds: [...frontier],
      stepDescription: `Inspecting ${currId}. Marking as VISITED and scanning adjacent channels.`,
      structureType: mode === 'bfs' ? 'queue' : 'stack',
      structureElements: [...frontier]
    });

    // Find unvisited neighbors
    const neighbors = adjList[currId].filter(n => !visited.includes(n));

    if (neighbors.length > 0) {
      neighbors.forEach(neighbor => {
        if (!frontier.includes(neighbor)) {
          frontier.push(neighbor);
        }
      });

      // Frame: Neighbors added to frontier
      frames.push({
        nodes,
        edges,
        currentNodeId: currId,
        visitedNodeIds: [...visited],
        frontierNodeIds: [...frontier],
        stepDescription: `Discovered unvisited neighbors for ${currId}: [${neighbors.join(', ')}]. Adding to ${mode === 'bfs' ? 'Queue' : 'Stack'}.`,
        structureType: mode === 'bfs' ? 'queue' : 'stack',
        structureElements: [...frontier]
      });
    }
  }

  // Final Frame
  frames.push({
    nodes,
    edges,
    currentNodeId: null,
    visitedNodeIds: [...visited],
    frontierNodeIds: [],
    stepDescription: `Traversal complete. All reachable network nodes successfully mapped using ${mode.toUpperCase()}.`,
    structureType: mode === 'bfs' ? 'queue' : 'stack',
    structureElements: []
  });

  return frames;
}
