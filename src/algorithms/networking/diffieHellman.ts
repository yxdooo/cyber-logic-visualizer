export interface DHFrame {
  stage: 'setup' | 'private_mix' | 'exchange' | 'final_key';
  p: number; // Ortak asal sayı (Prime)
  g: number; // Ortak taban (Generator)
  alicePrivate: number; // a
  bobPrivate: number;   // b
  alicePublic: number;  // A = g^a mod p
  bobPublic: number;    // B = g^b mod p
  aliceShared: number;  // S = B^a mod p
  bobShared: number;    // S = A^b mod p
  aliceColor: string;   // Alice'in o anki siber renk kodu (hex/rgb)
  bobColor: string;     // Bob'un o anki siber renk kodu (hex/rgb)
  stepDescription: string;
}

// Math Helper: (base^exp) % mod
const modPow = (base: number, exp: number, mod: number): number => {
  let res = 1;
  base = base % mod;
  while (exp > 0) {
    if (exp % 2 === 1) res = (res * base) % mod;
    base = (base * base) % mod;
    exp = Math.floor(exp / 2);
  }
  return res;
};

// Converts a value to a Hue color
const valToHsl = (val: number) => `hsl(${(val * 137.5) % 360}, 70%, 50%)`;

export function generateDHFrames(p: number, g: number, alicePriv: number, bobPriv: number): DHFrame[] {
  const frames: DHFrame[] = [];

  // Public keys
  const alicePublic = modPow(g, alicePriv, p);
  const bobPublic = modPow(g, bobPriv, p);

  // Shared secret
  const aliceShared = modPow(bobPublic, alicePriv, p);
  const bobShared = modPow(alicePublic, bobPriv, p);

  // 1. SETUP
  frames.push({
    stage: 'setup', p, g, alicePrivate: 0, bobPrivate: 0, alicePublic: 0, bobPublic: 0,
    aliceShared: 0, bobShared: 0, aliceColor: '#475569', bobColor: '#475569',
    stepDescription: `System ready. Alice and Bob agree on public parameters: G=${g}, P=${p}.`
  });

  // 2. PRIVATE MIX
  frames.push({
    stage: 'private_mix', p, g, alicePrivate: alicePriv, bobPrivate: bobPriv, alicePublic: 0, bobPublic: 0,
    aliceShared: 0, bobShared: 0, aliceColor: valToHsl(alicePriv), bobColor: valToHsl(bobPriv),
    stepDescription: `Alice and Bob choose secret keys. The terminal colors now represent their private values.`
  });

  // 3. EXCHANGE
  frames.push({
    stage: 'exchange', p, g, alicePrivate: alicePriv, bobPrivate: bobPriv, alicePublic, bobPublic,
    aliceShared: 0, bobShared: 0, aliceColor: valToHsl(alicePriv), bobColor: valToHsl(bobPriv),
    stepDescription: `Public keys computed (A=${alicePublic}, B=${bobPublic}). Exchanging values through the pipeline.`
  });

  // 4. FINAL KEY
  frames.push({
    stage: 'final_key', p, g, alicePrivate: alicePriv, bobPrivate: bobPriv, alicePublic, bobPublic,
    aliceShared, bobShared, aliceColor: valToHsl(aliceShared), bobColor: valToHsl(bobShared),
    stepDescription: `Shared secret computed: ${aliceShared}. Both sides converged to the same key!`
  });

  return frames;
}
