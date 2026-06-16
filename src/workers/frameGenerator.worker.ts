import { generateBubbleSortFrames } from '../algorithms/sorting/bubbleSort';
import { generateQuickSortFrames } from '../algorithms/sorting/quickSort';
import { generateXorCipherFrames } from '../algorithms/encryption/xorCipher';
import { generateAStarFrames } from '../algorithms/pathfinding/astar';
import { generateBstFrames } from '../algorithms/trees/bstSearch';
import { generateSHA256Frames } from '../algorithms/encryption/sha256';
import { generateGraphTraversalFrames } from '../algorithms/graphs/graphTraversal';
import { generateRSAFrames } from '../algorithms/encryption/rsa';
import { generateKnapsackFrames } from '../algorithms/optimization/knapsack';
import { generateDHFrames } from '../algorithms/networking/diffieHellman';
import { generatePerceptronFrames } from '../algorithms/ai/perceptron';
import { generateHuffmanFrames } from '../algorithms/compression/huffman';
import { generateLSystemFrames } from '../algorithms/math/lsystem';

self.onmessage = (e: MessageEvent) => {
  const { mode, payload } = e.data;

  try {
    let frames: any[] = [];

    switch (mode) {
      case 'sorting':
        frames = generateBubbleSortFrames(payload.rawArray);
        break;
      case 'sorting-race':
        frames = [
          {
            bubbleFrames: generateBubbleSortFrames(payload.rawArray),
            quickFrames: generateQuickSortFrames(payload.rawArray)
          }
        ];
        break;
      case 'encryption':
        frames = generateXorCipherFrames(payload.cryptoInput, payload.cryptoKey);
        break;
      case 'astar':
        frames = generateAStarFrames(payload.gridSize);
        break;
      case 'bst':
        frames = generateBstFrames(payload.bstDataset, payload.bstTarget);
        break;
      case 'sha256':
        frames = generateSHA256Frames(payload.cryptoInput);
        break;
      case 'rsa':
        frames = generateRSAFrames(payload.rsaP, payload.rsaQ, payload.rsaMessage);
        break;
      case 'knapsack':
        frames = generateKnapsackFrames(payload.knapsackItems, payload.knapsackCapacity);
        break;
      case 'dh':
        frames = generateDHFrames(23, 5, payload.dhAlicePriv, payload.dhBobPriv);
        break;
      case 'perceptron':
        frames = generatePerceptronFrames(payload.perceptronPoints, 0.1, 10);
        break;
      case 'huffman':
        frames = generateHuffmanFrames(payload.huffmanInput);
        break;
      case 'lsystem':
        frames = generateLSystemFrames(payload.dataSize || 5);
        break;
      case 'bfs':
      case 'dfs':
        frames = generateGraphTraversalFrames(payload.graphData.nodes, payload.graphData.edges, mode);
        break;
      default:
        frames = [];
    }

    self.postMessage({ status: 'success', frames, mode });
  } catch (error: any) {
    self.postMessage({ status: 'error', message: error.message, mode });
  }
};
