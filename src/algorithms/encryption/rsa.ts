export interface RSAFrame {
  stage: 'generating' | 'encrypting' | 'decrypting';
  p: number; q: number; n: bigint; phi: bigint; e: bigint; d: bigint;
  m: bigint; c: bigint; decryptedM: bigint;
  stepDescription: string;
}

// Math Helpers
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcd(b, a % b));

const modInverse = (e: bigint, phi: bigint): bigint => {
  let [m0, y, x] = [phi, 0n, 1n];
  while (e > 1n) {
    let q = e / phi;
    let t = phi;
    phi = e % phi; e = t;
    t = y;
    y = x - q * y; x = t;
  }
  return x < 0n ? x + m0 : x;
};

const power = (base: bigint, exp: bigint, mod: bigint): bigint => {
  let res = 1n;
  base = base % mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) res = (res * base) % mod;
    base = (base * base) % mod;
    exp = exp / 2n;
  }
  return res;
};

export function generateRSAFrames(p: number, q: number, message: number): RSAFrame[] {
  const frames: RSAFrame[] = [];
  const P = BigInt(p); const Q = BigInt(q);
  const n = P * Q;
  const phi = (P - 1n) * (Q - 1n);
  
  // Find e (usually 65537 but we find manually for small primes)
  let e = 3n;
  while (gcd(e, phi) !== 1n) e += 2n;
  const d = modInverse(e, phi);

  const M = BigInt(message);
  
  // 1. Key Generation
  frames.push({
    stage: 'generating', p, q, n, phi, e, d, m: 0n, c: 0n, decryptedM: 0n,
    stepDescription: `Key Forge: n = p*q = ${n}. Totient φ(n) = ${phi}. Public Key (e,n) = (${e}, ${n}). Private Key (d,n) = (${d}, ${n}).`
  });

  // 2. Encryption
  const C = power(M, e, n);
  frames.push({
    stage: 'encrypting', p, q, n, phi, e, d, m: M, c: C, decryptedM: 0n,
    stepDescription: `Encryption: C = M^e mod n -> ${M}^${e} mod ${n} = ${C}. Message encrypted!`
  });

  // 3. Decryption
  const decryptedM = power(C, d, n);
  frames.push({
    stage: 'decrypting', p, q, n, phi, e, d, m: M, c: C, decryptedM,
    stepDescription: `Decryption: M = C^d mod n -> ${C}^${d} mod ${n} = ${decryptedM}. Original message restored.`
  });

  return frames;
}
