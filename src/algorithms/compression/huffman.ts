export interface HuffmanNode {
  id: string;
  label: string;
  frequency: number;
  leftId: string | null;
  rightId: string | null;
  x: number;
  y: number;
  bit: string | null; // Sola giden kollar 0, sağa gidenler 1
}

export interface HuffmanFrame {
  stage: 'frequency' | 'building' | 'complete';
  nodes: { [id: string]: HuffmanNode };
  activeNodes: string[]; // O an birleştirilen iki düğümün ID'leri
  codeTable: { [char: string]: string };
  originalSizeBits: number;
  compressedSizeBits: number;
  stepDescription: string;
}

export function generateHuffmanFrames(input: string): HuffmanFrame[] {
  const frames: HuffmanFrame[] = [];
  const text = input || "BABBAGE";
  
  // 1. Frekans Analizi
  const freqs: { [key: string]: number } = {};
  for (const char of text) {
    freqs[char] = (freqs[char] || 0) + 1;
  }

  // Başlangıç yaprak düğümlerini oluşturma (Tabanda yan yana dizilecekler)
  let forest: HuffmanNode[] = Object.entries(freqs).map(([char, freq], idx) => ({
    id: `leaf-${char}-${idx}`,
    label: char,
    frequency: freq,
    leftId: null,
    rightId: null,
    x: 50 + idx * 75, // Alt tabanda yan yana dizilim
    y: 280,
    bit: null
  }));

  const allNodes: { [id: string]: HuffmanNode } = {};
  forest.forEach(n => { allNodes[n.id] = n; });

  frames.push({
    stage: 'frequency',
    nodes: JSON.parse(JSON.stringify(allNodes)),
    activeNodes: [],
    codeTable: {},
    originalSizeBits: text.length * 8,
    compressedSizeBits: 0,
    stepDescription: `Frequency analysis complete for "${text}". Created leaf nodes for each unique character.`
  });

  let internalCounter = 0;

  // 2. Bottom-Up Ağaç İnşası
  while (forest.length > 1) {
    // Frekansa göre küçükten büyüğe sırala
    forest.sort((a, b) => a.frequency - b.frequency);

    // En küçük iki düğümü seç
    const left = forest.shift()!;
    const right = forest.shift()!;

    left.bit = '0';
    right.bit = '1';
    allNodes[left.id].bit = '0';
    allNodes[right.id].bit = '1';

    // Üst ebeveyn (Parent) düğümü oluştur (Koordinatı tam iki çocuğun ortasında ve yukarısında)
    const parentId = `internal-${internalCounter++}`;
    const parentNode: HuffmanNode = {
      id: parentId,
      label: `${left.frequency + right.frequency}`,
      frequency: left.frequency + right.frequency,
      leftId: left.id,
      rightId: right.id,
      x: (left.x + right.x) / 2,
      y: Math.min(left.y, right.y) - 55, // Yukarı doğru tırmanma
      bit: null
    };

    allNodes[parentId] = parentNode;
    forest.push(parentNode);

    frames.push({
      stage: 'building',
      nodes: JSON.parse(JSON.stringify(allNodes)),
      activeNodes: [left.id, right.id],
      codeTable: {},
      originalSizeBits: text.length * 8,
      compressedSizeBits: 0,
      stepDescription: `Combined nodes [${left.label}] and [${right.label}] into a new parent node with combined weight ${parentNode.frequency}.`
    });
  }

  // 3. Kod Tablosunu Üretme (Traverse Tree)
  const codeTable: { [char: string]: string } = {};
  const root = forest[0];

  const buildCodes = (nodeId: string | null, currentCode: string) => {
    if (!nodeId) return;
    const node = allNodes[nodeId];
    if (!node.leftId && !node.rightId) {
      codeTable[node.label] = currentCode;
      return;
    }
    if (node.leftId) buildCodes(node.leftId, currentCode + '0');
    if (node.rightId) buildCodes(node.rightId, currentCode + '1');
  };

  if (root) {
    buildCodes(root.id, "");
  }

  // Sıkıştırılmış bit boyutunu hesapla
  let compressedSize = 0;
  for (const char of text) {
    compressedSize += codeTable[char]?.length || 0;
  }

  frames.push({
    stage: 'complete',
    nodes: JSON.parse(JSON.stringify(allNodes)),
    activeNodes: [],
    codeTable,
    originalSizeBits: text.length * 8,
    compressedSizeBits: compressedSize,
    stepDescription: `Huffman Tree optimization complete! Generated binary bitwise translation map.`
  });

  return frames;
}
