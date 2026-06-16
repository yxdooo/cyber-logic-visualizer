import type { SortFrame } from './bubbleSort';

export function generateQuickSortFrames(inputArray: number[]): SortFrame[] {
  const frames: SortFrame[] = [];
  const arr = inputArray.map((val, idx) => ({ id: `id-${val}-${idx}`, value: val }));
  let compCount = 0;
  let swapCount = 0;

  const pushFrame = (
    comparingIndices: number[] = [],
    swappingIndices: number[] = [],
    isSorted: boolean = false,
    pivotIndex: number = -1
  ) => {
    frames.push({
      array: [...arr],
      comparingIndices,
      swappingIndices,
      isSorted,
      stepDescription: isSorted ? "QuickSort Complete! Array is sorted." : "Partitioning array...",
      comparisons: compCount,
      swaps: swapCount,
      pivotIndex
    });
  };

  pushFrame([], [], false, -1);

  const partition = (low: number, high: number): number => {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      compCount++;
      pushFrame([j, high], [], false, high);
      if (arr[j].value < pivot.value) {
        i++;
        swapCount++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        pushFrame([], [i, j], false, high);
      }
    }
    swapCount++;
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    pushFrame([], [i + 1, high], false, high);
    return i + 1;
  };

  const quickSort = (low: number, high: number) => {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    }
  };

  quickSort(0, arr.length - 1);
  pushFrame([], [], true, -1);
  return frames;
}
