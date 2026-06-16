export interface LSystemFrame {
  depth: number;
  lsystemString: string;
  lines: { x1: number; y1: number; x2: number; y2: number; color: string }[];
  stepDescription: string;
}

export function generateLSystemFrames(maxDepth: number): LSystemFrame[] {
  const frames: LSystemFrame[] = [];
  const axiom = "X";
  const rules: Record<string, string> = {
    "X": "F+[[X]-X]-F[-FX]+X",
    "F": "FF"
  };

  const angleDelta = 25 * (Math.PI / 180);

  let currentString = axiom;

  const generateLines = (str: string, depth: number) => {
    const lines: { x1: number; y1: number; x2: number; y2: number; color: string }[] = [];
    const stack: { x: number; y: number; angle: number }[] = [];
    
    let x = 300; // SVG center width
    let y = 350; // SVG bottom
    let angle = -Math.PI / 2; // Pointing up
    
    // Scale line length based on depth to fit SVG
    const len = 100 / Math.pow(1.5, depth);

    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      if (char === "F") {
        const x2 = x + Math.cos(angle) * len;
        const y2 = y + Math.sin(angle) * len;
        // Color based on depth/height
        const hue = 120 + (depth * 20); // Greenish to cyan
        lines.push({ x1: x, y1: y, x2, y2, color: `hsl(${hue}, 80%, 60%)` });
        x = x2;
        y = y2;
      } else if (char === "+") {
        angle += angleDelta;
      } else if (char === "-") {
        angle -= angleDelta;
      } else if (char === "[") {
        stack.push({ x, y, angle });
      } else if (char === "]") {
        const state = stack.pop();
        if (state) {
          x = state.x;
          y = state.y;
          angle = state.angle;
        }
      }
    }
    return lines;
  };

  // Generate for depth 0
  frames.push({
    depth: 0,
    lsystemString: currentString,
    lines: generateLines(currentString, 0),
    stepDescription: `Axiom (Depth 0): ${currentString}`
  });

  // Generate for subsequent depths
  for (let d = 1; d <= maxDepth; d++) {
    let nextString = "";
    for (let i = 0; i < currentString.length; i++) {
      const char = currentString[i];
      nextString += rules[char] || char;
    }
    currentString = nextString;
    
    frames.push({
      depth: d,
      lsystemString: currentString.length > 50 ? currentString.substring(0, 50) + "..." : currentString,
      lines: generateLines(currentString, d),
      stepDescription: `Depth ${d}: Expanding rules. String length: ${currentString.length}`
    });
  }

  return frames;
}
