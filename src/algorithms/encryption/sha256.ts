export interface SHA256Frame {
  stage: 'padding' | 'compression' | 'final';
  round: number; // 0 - 63
  registers: {
    a: string; b: string; c: string; d: string;
    e: string; f: string; g: string; h: string;
  };
  w: string[];
  currentWIdx: number;
  stepDescription: string;
  finalHash?: string;
}

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

const toHex32 = (num: number): string => {
  return (num >>> 0).toString(16).padStart(8, '0');
};

const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));
const sigma0 = (x: number) => rotr(7, x) ^ rotr(18, x) ^ (x >>> 3);
const sigma1 = (x: number) => rotr(17, x) ^ rotr(19, x) ^ (x >>> 10);
const SIGMA0 = (x: number) => rotr(2, x) ^ rotr(13, x) ^ rotr(22, x);
const SIGMA1 = (x: number) => rotr(6, x) ^ rotr(11, x) ^ rotr(25, x);
const ch = (x: number, y: number, z: number) => (x & y) ^ (~x & z);
const maj = (x: number, y: number, z: number) => (x & y) ^ (x & z) ^ (y & z);

export function generateSHA256Frames(input: string): SHA256Frame[] {
  const frames: SHA256Frame[] = [];

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;

  let reg = {
    a: toHex32(h0), b: toHex32(h1), c: toHex32(h2), d: toHex32(h3),
    e: toHex32(h4), f: toHex32(h5), g: toHex32(h6), h: toHex32(h7)
  };

  let wArray = Array(64).fill("00000000");

  frames.push({
    stage: 'padding',
    round: 0,
    registers: { ...reg },
    w: [...wArray],
    currentWIdx: -1,
    stepDescription: `SHA-256 initialized for "${input}". Hardware registers (H0-H7) set to initial hash values.`
  });

  frames.push({
    stage: 'padding',
    round: 0,
    registers: { ...reg },
    w: [...wArray],
    currentWIdx: -1,
    stepDescription: `Text converted to binary format, '1' bit appended, and padded to 512-bit block boundary.`
  });

  const msgBuffer = new TextEncoder().encode(input);
  const words = new Uint32Array(64);
  
  for (let i = 0; i < msgBuffer.length; i++) {
    words[i >> 2] |= msgBuffer[i] << (24 - (i % 4) * 8);
  }
  
  if (msgBuffer.length < 56) {
    words[msgBuffer.length >> 2] |= 0x80 << (24 - (msgBuffer.length % 4) * 8);
    words[15] = msgBuffer.length * 8;
  }

  for (let t = 16; t < 64; t++) {
    words[t] = (sigma1(words[t - 2]) + words[t - 7] + sigma0(words[t - 15]) + words[t - 16]) >>> 0;
  }

  wArray = Array.from(words).map(val => toHex32(val));

  frames.push({
    stage: 'padding',
    round: 0,
    registers: { ...reg },
    w: [...wArray],
    currentWIdx: 15,
    stepDescription: `Message Schedule (W) created. First 16 words derived from input, remaining 48 expanded via logical formulas.`
  });

  let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;

  for (let t = 0; t < 64; t++) {
    const t1 = (h + SIGMA1(e) + ch(e, f, g) + K[t] + words[t]) >>> 0;
    const t2 = (SIGMA0(a) + maj(a, b, c)) >>> 0;

    h = g;
    g = f;
    f = e;
    e = (d + t1) >>> 0;
    d = c;
    c = b;
    b = a;
    a = (t1 + t2) >>> 0;

    reg = {
      a: toHex32(a), b: toHex32(b), c: toHex32(c), d: toHex32(d),
      e: toHex32(e), f: toHex32(f), g: toHex32(g), h: toHex32(h)
    };

    frames.push({
      stage: 'compression',
      round: t + 1,
      registers: { ...reg },
      w: [...wArray],
      currentWIdx: t,
      stepDescription: `Round ${t + 1}/64: Constants W_${t} (${wArray[t]}) and K_${t} processed. Registers shifted, A and E recalculated.`
    });
  }

  h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
  h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;

  const finalHash = toHex32(h0) + toHex32(h1) + toHex32(h2) + toHex32(h3) + 
                    toHex32(h4) + toHex32(h5) + toHex32(h6) + toHex32(h7);

  frames.push({
    stage: 'final',
    round: 64,
    registers: {
      a: toHex32(h0), b: toHex32(h1), c: toHex32(h2), d: toHex32(h3),
      e: toHex32(h4), f: toHex32(h5), g: toHex32(h6), h: toHex32(h7)
    },
    w: [...wArray],
    currentWIdx: -1,
    stepDescription: `Compression finished! Initial values added to final state. 256-bit Final Hash successfully generated.`,
    finalHash
  });

  return frames;
}
