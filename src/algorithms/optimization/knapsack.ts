export interface KnapsackItem {
  id: number;
  weight: number;
  value: number;
}

export interface KnapsackFrame {
  matrix: number[][]; // 2D DP Table
  currentItemIndex: number; // Current processing item
  currentCapacity: number; // Current processing weight capacity
  decision: string; // "Taken", "Not Taken", etc.
  stepDescription: string;
  selectedItemIds: number[]; // For the final backtracking result
}

export function generateKnapsackFrames(items: KnapsackItem[], capacity: number): KnapsackFrame[] {
  const frames: KnapsackFrame[] = [];
  const n = items.length;
  // Initialize matrix with 0s (n+1 rows, capacity+1 columns)
  let matrix = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

  frames.push({
    matrix: JSON.parse(JSON.stringify(matrix)),
    currentItemIndex: -1,
    currentCapacity: -1,
    decision: 'init',
    stepDescription: 'DP Table initialized. Calculating optimal values for all sub-problems...',
    selectedItemIds: []
  });

  for (let i = 1; i <= n; i++) {
    const item = items[i - 1];
    for (let w = 0; w <= capacity; w++) {
      if (item.weight <= w) {
        // Bellman Equation: max(dp[i-1][w], value + dp[i-1][w - weight])
        const include = item.value + matrix[i - 1][w - item.weight];
        const exclude = matrix[i - 1][w];
        matrix[i][w] = Math.max(include, exclude);
      } else {
        matrix[i][w] = matrix[i - 1][w];
      }

      frames.push({
        matrix: JSON.parse(JSON.stringify(matrix)),
        currentItemIndex: i,
        currentCapacity: w,
        decision: item.weight <= w ? 'evaluating' : 'skip',
        stepDescription: `Processing Item ${i} (W:${item.weight}, V:${item.value}) at capacity ${w}.`,
        selectedItemIds: []
      });
    }
  }

  // Backtracking to find the exact items we picked
  const selectedItemIds: number[] = [];
  let currentW = capacity;
  for (let i = n; i > 0 && matrix[i][currentW] > 0; i--) {
    if (matrix[i][currentW] !== matrix[i - 1][currentW]) {
      selectedItemIds.push(items[i - 1].id);
      currentW -= items[i - 1].weight;
    }
  }

  frames.push({
    matrix: JSON.parse(JSON.stringify(matrix)),
    currentItemIndex: -1,
    currentCapacity: -1,
    decision: 'done',
    stepDescription: `DP Computation complete! Max value achievable is ${matrix[n][capacity]}.`,
    selectedItemIds: selectedItemIds.reverse()
  });

  return frames;
}
