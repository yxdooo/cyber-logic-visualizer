export interface ComplexityInfo {
  name: string;
  time: string;
  space: string;
  description: string;
}

export const complexityMap: Record<string, ComplexityInfo> = {
  'sorting': {
    name: 'Bubble Sort',
    time: 'O(N²)',
    space: 'O(1)',
    description: 'Compares and swaps adjacent elements. Very inefficient for large datasets.'
  },
  'sorting-race': {
    name: 'Sorting Race (Bubble vs QuickSort)',
    time: 'O(N²) vs O(N log N)',
    space: 'O(1) vs O(log N)',
    description: 'A visual race comparing the quadratic time of Bubble Sort with the logarithmic time of QuickSort.'
  },
  'encryption': {
    name: 'XOR Cipher',
    time: 'O(N)',
    space: 'O(N)',
    description: 'Linear time encryption applying the XOR bitwise operator to each character with the key.'
  },
  'astar': {
    name: 'A* Pathfinding',
    time: 'O(E log V)',
    space: 'O(V)',
    description: 'Heuristic-based search algorithm that finds the shortest path optimally.'
  },
  'bst': {
    name: 'Binary Search Tree',
    time: 'O(log N)',
    space: 'O(N)',
    description: 'Tree traversal where each step halves the search space, assuming a balanced tree.'
  },
  'sha256': {
    name: 'SHA-256 Hashing',
    time: 'O(N)',
    space: 'O(1)',
    description: 'Processes data in 512-bit blocks. Time scales linearly with input size.'
  },
  'bfs': {
    name: 'Breadth-First Search',
    time: 'O(V + E)',
    space: 'O(V)',
    description: 'Explores equally in all directions using a Queue (FIFO).'
  },
  'dfs': {
    name: 'Depth-First Search',
    time: 'O(V + E)',
    space: 'O(V)',
    description: 'Explores as deep as possible along each branch before backtracking using a Stack (LIFO).'
  },
  'rsa': {
    name: 'RSA Asymmetric Encryption',
    time: 'O(1) * modular exp',
    space: 'O(1)',
    description: 'Encryption time is dictated by modular exponentiation efficiency.'
  },
  'knapsack': {
    name: '0/1 Knapsack (DP)',
    time: 'O(N * W)',
    space: 'O(N * W)',
    description: 'Dynamic programming table where N is number of items and W is max capacity.'
  },
  'dh': {
    name: 'Diffie-Hellman Key Exchange',
    time: 'O(1) * modular exp',
    space: 'O(1)',
    description: 'Relies on the computational difficulty of the discrete logarithm problem.'
  },
  'perceptron': {
    name: 'Perceptron (AI)',
    time: 'O(E * N)',
    space: 'O(N)',
    description: 'Training time depends on Epochs (E) and number of Data Points (N).'
  },
  'huffman': {
    name: 'Huffman Coding',
    time: 'O(N log N)',
    space: 'O(N)',
    description: 'Constructs an optimal prefix tree by repeatedly merging the lowest frequency nodes.'
  },
  'lsystem': {
    name: 'L-System Fractal Tree',
    time: 'O(Branch Factor ^ Depth)',
    space: 'O(Depth)',
    description: 'Generates a fractal structure using recursive substitution rules. Exhibits exponential growth.'
  }
};
