// Simple 2D Perlin noise implementation based on permutation tables.
const permutation = new Uint8Array(512);
const p = new Uint8Array(256);

function init(seed = 42): void {
  for (let i = 0; i < 256; i++) p[i] = i;
  let n: number;
  let q: number;
  for (let i = 255; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    n = seed % (i + 1);
    q = p[i];
    p[i] = p[n];
    p[n] = q;
  }
  for (let i = 0; i < 512; i++) permutation[i] = p[i & 255];
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(t: number, a: number, b: number): number {
  return a + t * (b - a);
}

function grad(hash: number, x: number, y: number): number {
  const h = hash & 3;
  return (h & 1 ? -x : x) + (h & 2 ? -y : y);
}

export function perlin2D(x: number, y: number, seed = 42): number {
  if (permutation[0] === 0) init(seed);
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;

  x -= Math.floor(x);
  y -= Math.floor(y);

  const u = fade(x);
  const v = fade(y);

  const aa = permutation[X + permutation[Y]];
  const ab = permutation[X + permutation[Y + 1]];
  const ba = permutation[X + 1 + permutation[Y]];
  const bb = permutation[X + 1 + permutation[Y + 1]];

  const x1 = lerp(u, grad(aa, x, y), grad(ba, x - 1, y));
  const x2 = lerp(u, grad(ab, x, y - 1), grad(bb, x - 1, y - 1));
  return (lerp(v, x1, x2) + 1) * 0.5;
}
