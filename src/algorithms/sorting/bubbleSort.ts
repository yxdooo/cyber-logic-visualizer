export interface SortElement {
  id: string;
  value: number;
}

export interface SortFrame {
  array: SortElement[];
  comparingIndices: number[];
  swappingIndices: number[];
  isSorted: boolean;
  stepDescription: string;
  comparisons: number;
  swaps: number;
  pivotIndex?: number;
}

export function generateBubbleSortFrames(input: number[]): SortFrame[] {
  // Convert input numbers to unique objects so Framer Motion can track them across swaps
  const arr = input.map((val, idx) => ({ id: `id-${val}-${idx}`, value: val }));
  const frames: SortFrame[] = [];
  const n = arr.length;

  let compCount = 0;
  let swapCount = 0;

  // Initial state
  frames.push({ array: [...arr], comparingIndices: [], swappingIndices: [], isSorted: false, stepDescription: "Ready to sort.", comparisons: 0, swaps: 0 });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Frame 1: Comparing
      compCount++;
      frames.push({ array: [...arr], comparingIndices: [j, j + 1], swappingIndices: [], isSorted: false, stepDescription: `Comparing ${arr[j].value} and ${arr[j+1].value}.`, comparisons: compCount, swaps: swapCount });

      if (arr[j].value > arr[j + 1].value) {
        // Swap
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        // Frame 2: Swapping
        swapCount++;
        frames.push({ array: [...arr], comparingIndices: [], swappingIndices: [j, j + 1], isSorted: false, stepDescription: `Swapping ${arr[j].value} and ${arr[j+1].value}.`, comparisons: compCount, swaps: swapCount });
      }
    }
  }

  // Final State
  frames.push({ array: [...arr], comparingIndices: [], swappingIndices: [], isSorted: true, stepDescription: "Bubble Sort Complete!", comparisons: compCount, swaps: swapCount });
  return frames;
}
