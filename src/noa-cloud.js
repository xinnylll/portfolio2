import { Mesh, Vector3 } from "three";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";

export const DOT_COUNT = 66000;
const CANDIDATE_COUNT = DOT_COUNT * 5;
const VOXEL = 0.022;
const NEIGHBOR_RADIUS = 0.03;
const VISOR_HALF = 0.215;
const CLEARANCE = 0.028;

const samplePosition = new Vector3();
const sampleNormal = new Vector3();

export function firstMesh(root) {
  let mesh = null;
  root.traverse((object) => {
    if (!mesh && object.isMesh) mesh = object;
  });
  return mesh;
}

function isLeaf(x, y, z) {
  const dx = x - 0.02;
  const dz = z + 0.06;
  return x > 0.13 && y > 0.6 && dx * dx + dz * dz > 0.035;
}

function topEdge(x) {
  const t = x / VISOR_HALF;
  return 0.378 - 0.022 * t * t;
}

function lowerEdge(x) {
  const t = x / VISOR_HALF;
  const nose = Math.exp(-((x / 0.034) ** 2));
  return 0.282 + 0.032 * nose + 0.026 * t * t * t * t;
}

function cellKey(ix, iy, iz = 0) {
  return `${ix},${iy},${iz}`;
}

function buildHeightMap(cand, count) {
  const map = new Map();
  for (let i = 0; i < count; i += 1) {
    const x = cand[i * 6];
    const y = cand[i * 6 + 1];
    const z = cand[i * 6 + 2];
    const nz = cand[i * 6 + 5];
    if (nz < 0.2 || x < -0.32 || x > 0.32 || y < 0.2 || y > 0.45) continue;
    const key = cellKey(Math.floor(x / 0.01), Math.floor(y / 0.01));
    const current = map.get(key);
    if (current === undefined || z > current) map.set(key, z);
  }
  return map;
}

function faceHeight(map, x, y) {
  const ix = Math.floor(x / 0.01);
  const iy = Math.floor(y / 0.01);
  let best = Number.NEGATIVE_INFINITY;
  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      const value = map.get(cellKey(ix + dx, iy + dy));
      if (value !== undefined && value > best) best = value;
    }
  }
  return best;
}

function highestFace(map, x0, x1, y0, y1) {
  let best = Number.NEGATIVE_INFINITY;
  for (let x = x0; x <= x1 + 1e-8; x += 0.01) {
    for (let y = y0; y <= y1 + 1e-8; y += 0.01) {
      const value = faceHeight(map, x, y);
      if (value > best) best = value;
    }
  }
  return best;
}

function fitVisor(map) {
  const crown = highestFace(map, -0.06, 0.06, 0.3, 0.36);
  if (!Number.isFinite(crown)) return { front: 0, wrap: 2.4 };
  const front = crown + CLEARANCE;
  let wrap = Number.POSITIVE_INFINITY;
  for (let x = -VISOR_HALF; x <= VISOR_HALF + 1e-8; x += 0.01) {
    if (Math.abs(x) < 0.05) continue;
    const need = highestFace(map, x, x, lowerEdge(x), topEdge(x));
    if (!Number.isFinite(need)) continue;
    const value = (front - need - 0.7 * CLEARANCE) / (x * x);
    if (value < wrap) wrap = value;
  }
  if (!Number.isFinite(wrap) || wrap <= 0) wrap = 2.4;
  return { front, wrap };
}

function jitter(amount = 0.002) {
  return (Math.random() - 0.5) * amount * 2;
}

function pushDot(dots, x, y, z, nx, ny, nz, part) {
  const length = Math.hypot(nx, ny, nz) || 1;
  dots.push(x, y, z, nx / length, ny / length, nz / length, part);
}

function buildVisor(map) {
  const { front, wrap } = fitVisor(map);
  const dots = [];
  const surfaceZ = (x) => front - wrap * x * x;
  const normalAt = (x) => {
    const nx = 2 * wrap * x;
    const nz = 1;
    const length = Math.hypot(nx, nz);
    return [nx / length, 0, nz / length];
  };

  for (let i = 0; i < 950; i += 1) {
    const x = -VISOR_HALF + Math.random() * VISOR_HALF * 2;
    const y = topEdge(x) - Math.random() ** 2 * 0.016;
    const z = surfaceZ(x) + 0.004;
    const [nx, ny, nz] = normalAt(x);
    pushDot(dots, x + jitter(), y + jitter(0.001), z + jitter(), nx, ny, nz, 3);
  }

  for (let i = 0; i < 380; i += 1) {
    const x = -VISOR_HALF + Math.random() * VISOR_HALF * 2;
    const y = lowerEdge(x);
    const z = surfaceZ(x) + 0.002;
    const [nx, ny, nz] = normalAt(x);
    pushDot(dots, x + jitter(), y + jitter(), z + jitter(), nx, ny, nz, 3);
  }

  for (const side of [-1, 1]) {
    const x = side * VISOR_HALF;
    const y0 = lowerEdge(x);
    const y1 = topEdge(x);
    const [nx, ny, nz] = normalAt(x);
    for (let i = 0; i < 70; i += 1) {
      const y = y0 + ((i + 0.5) / 70) * (y1 - y0);
      pushDot(dots, x + jitter(), y + jitter(), surfaceZ(x) + jitter(), nx, ny, nz, 3);
    }
  }

  for (let i = 0; i < 1500; i += 1) {
    const x = -VISOR_HALF + Math.random() * VISOR_HALF * 2;
    const y0 = lowerEdge(x);
    const y1 = topEdge(x);
    const y = y0 + Math.random() * (y1 - y0);
    const [nx, ny, nz] = normalAt(x);
    pushDot(dots, x + jitter(), y + jitter(), surfaceZ(x) + jitter(0.001), nx, ny, nz, 4);
  }

  for (const side of [-1, 1]) {
    const x0 = side * VISOR_HALF;
    const y = topEdge(x0) - 0.008;
    const z0 = surfaceZ(x0);
    for (let i = 0; i < 70; i += 1) {
      const t = i / 69;
      const x = x0 + side * t * 0.03;
      const z = z0 - t * 0.15;
      const [nx, ny, nz] = normalAt(x0);
      pushDot(dots, x + jitter(), y + jitter(0.001), z + jitter(), nx, ny, nz, 3);
    }
  }

  return dots;
}

function smallestCap(counts, target) {
  let max = 0;
  for (const count of counts) if (count > max) max = count;
  let lo = 0;
  let hi = max;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    let sum = 0;
    for (const count of counts) sum += Math.min(count, mid);
    if (sum >= target) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = list[i];
    list[i] = list[j];
    list[j] = swap;
  }
  return list;
}

function voxelIndex(x, y, z) {
  return cellKey(Math.floor(x / VOXEL), Math.floor(y / VOXEL), Math.floor(z / VOXEL));
}

function thinBust(cand, count, leaves, needed) {
  const groups = new Map();
  const order = [];
  for (let i = 0; i < count; i += 1) {
    if (leaves.has(i)) continue;
    const key = voxelIndex(cand[i * 6], cand[i * 6 + 1], cand[i * 6 + 2]);
    let group = groups.get(key);
    if (!group) {
      group = [];
      groups.set(key, group);
      order.push(group);
    }
    group.push(i);
  }
  const cap = smallestCap(
    order.map((group) => group.length),
    1.8 * needed,
  );
  const pool = [];
  for (const group of order) {
    const keep = Math.min(group.length, cap);
    for (let i = 0; i < keep; i += 1) pool.push(group[i]);
  }
  shuffle(pool);
  return pool.slice(0, needed);
}

function buildNeighborGrid(cand, count) {
  const half = Math.floor(count / 2);
  const grid = new Map();
  const inv = 1 / NEIGHBOR_RADIUS;
  for (let i = 0; i < half; i += 1) {
    const key = cellKey(
      Math.floor(cand[i * 6] * inv),
      Math.floor(cand[i * 6 + 1] * inv),
      Math.floor(cand[i * 6 + 2] * inv),
    );
    let bucket = grid.get(key);
    if (!bucket) {
      bucket = [];
      grid.set(key, bucket);
    }
    bucket.push(i);
  }
  return { grid, half, inv };
}

function shadeDots(dots, stride, cand, count) {
  const { grid, inv } = buildNeighborGrid(cand, count);
  const radius2 = NEIGHBOR_RADIUS * NEIGHBOR_RADIUS;
  const dotCount = dots.length / stride;
  const ridges = new Float32Array(dotCount);
  const counts = new Float32Array(dotCount);

  for (let i = 0; i < dotCount; i += 1) {
    const x = dots[i * stride];
    const y = dots[i * stride + 1];
    const z = dots[i * stride + 2];
    const nx = dots[i * stride + 3];
    const ny = dots[i * stride + 4];
    const nz = dots[i * stride + 5];
    const ix = Math.floor(x * inv);
    const iy = Math.floor(y * inv);
    const iz = Math.floor(z * inv);
    let sx = 0;
    let sy = 0;
    let sz = 0;
    let neighbors = 0;
    for (let dz = -1; dz <= 1; dz += 1) {
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) {
          const bucket = grid.get(cellKey(ix + dx, iy + dy, iz + dz));
          if (!bucket) continue;
          for (let b = 0; b < bucket.length; b += 1) {
            const index = bucket[b];
            const ox = cand[index * 6] - x;
            const oy = cand[index * 6 + 1] - y;
            const oz = cand[index * 6 + 2] - z;
            const distance2 = ox * ox + oy * oy + oz * oz;
            if (distance2 > radius2 || distance2 < 1e-12) continue;
            sx += ox;
            sy += oy;
            sz += oz;
            neighbors += 1;
          }
        }
      }
    }
    counts[i] = neighbors;
    if (neighbors > 0) {
      const inverse = 1 / neighbors;
      ridges[i] = -((sx * inverse) * nx + (sy * inverse) * ny + (sz * inverse) * nz) / NEIGHBOR_RADIUS;
    }
  }

  const sortedRidge = Array.from(ridges, Math.abs).sort((a, b) => a - b);
  const rank = Math.max(0, Math.ceil(0.9 * sortedRidge.length) - 1);
  const scale = sortedRidge[rank] || 1;
  const sortedCount = Array.from(counts).sort((a, b) => a - b);
  const mid = sortedCount.length >> 1;
  const median = sortedCount.length % 2 === 0
    ? (sortedCount[mid - 1] + sortedCount[mid]) * 0.5
    : sortedCount[mid];
  const thinScale = 0.55 * median;

  const shade = new Float32Array(dotCount * 2);
  for (let i = 0; i < dotCount; i += 1) {
    const ridge = scale > 0 ? ridges[i] / scale : 0;
    shade[i * 2] = Math.max(-1, Math.min(1, ridge));
    const thin = thinScale > 0 ? 1 - counts[i] / thinScale : 1;
    shade[i * 2 + 1] = Math.max(0, Math.min(1, thin));
  }
  return shade;
}

export function buildCloudFromMesh(sourceMesh) {
  sourceMesh.updateWorldMatrix(true, false);
  const geometry = sourceMesh.geometry.clone();
  geometry.applyMatrix4(sourceMesh.matrixWorld);
  if (!geometry.getAttribute("normal")) geometry.computeVertexNormals();

  const sampler = new MeshSurfaceSampler(new Mesh(geometry)).build();
  const cand = new Float32Array(CANDIDATE_COUNT * 6);
  const leaves = new Set();
  for (let i = 0; i < CANDIDATE_COUNT; i += 1) {
    sampler.sample(samplePosition, sampleNormal);
    const offset = i * 6;
    cand[offset] = samplePosition.x;
    cand[offset + 1] = samplePosition.y;
    cand[offset + 2] = samplePosition.z;
    cand[offset + 3] = sampleNormal.x;
    cand[offset + 4] = sampleNormal.y;
    cand[offset + 5] = sampleNormal.z;
    if (isLeaf(samplePosition.x, samplePosition.y, samplePosition.z)) leaves.add(i);
  }

  const heightMap = buildHeightMap(cand, CANDIDATE_COUNT);
  const visor = buildVisor(heightMap);
  const visorCount = visor.length / 7;
  const leafList = [];
  for (let i = 0; i < CANDIDATE_COUNT; i += 1) {
    if (leaves.has(i)) leafList.push(i);
  }
  let leafKeep = Math.floor(leafList.length * 0.6);
  if (leafKeep + visorCount > DOT_COUNT) leafKeep = Math.max(0, DOT_COUNT - visorCount);
  const bustNeeded = DOT_COUNT - leafKeep - visorCount;
  const bustIds = thinBust(cand, CANDIDATE_COUNT, leaves, bustNeeded);

  const stride = 7;
  const model = new Float32Array(DOT_COUNT * stride);
  let cursor = 0;
  const writeCandidate = (index, part) => {
    const from = index * 6;
    const to = cursor * stride;
    model[to] = cand[from];
    model[to + 1] = cand[from + 1];
    model[to + 2] = cand[from + 2];
    model[to + 3] = cand[from + 3];
    model[to + 4] = cand[from + 4];
    model[to + 5] = cand[from + 5];
    model[to + 6] = part;
    cursor += 1;
  };
  for (let i = 0; i < leafKeep; i += 1) writeCandidate(leafList[i], 2);
  for (let i = 0; i < bustIds.length; i += 1) writeCandidate(bustIds[i], 1);
  model.set(visor, cursor * stride);
  cursor += visorCount;
  while (cursor < DOT_COUNT && bustIds.length > 0) {
    writeCandidate(bustIds[cursor % bustIds.length], 1);
  }
  if (cursor < DOT_COUNT) {
    const fallback = bustIds[0] ?? leafList[0] ?? 0;
    while (cursor < DOT_COUNT) writeCandidate(fallback, 1);
  }

  const shade = shadeDots(model, stride, cand, CANDIDATE_COUNT);
  const position = new Float32Array(DOT_COUNT * 3);
  const normal = new Float32Array(DOT_COUNT * 3);
  const aRand = new Float32Array(DOT_COUNT);
  const aPart = new Float32Array(DOT_COUNT);
  let glintMin = Number.POSITIVE_INFINITY;
  let glintMax = Number.NEGATIVE_INFINITY;

  for (let i = 0; i < DOT_COUNT; i += 1) {
    const from = i * stride;
    const x = model[from] * 2.8;
    const y = model[from + 1] * 2.8 - 0.68;
    const z = model[from + 2] * 2.8;
    position[i * 3] = x;
    position[i * 3 + 1] = y;
    position[i * 3 + 2] = z;
    normal[i * 3] = model[from + 3];
    normal[i * 3 + 1] = model[from + 4];
    normal[i * 3 + 2] = model[from + 5];
    aRand[i] = Math.random();
    aPart[i] = model[from + 6];
    if (aPart[i] > 1.5) {
      if (x < glintMin) glintMin = x;
      if (x > glintMax) glintMax = x;
    }
  }
  if (!Number.isFinite(glintMin)) {
    glintMin = 0;
    glintMax = 0;
  }

  return {
    position,
    normal,
    aRand,
    aShade: shade,
    aPart,
    glintMin,
    glintMax,
    count: DOT_COUNT,
    leafCount: leafKeep,
    visorCount,
    bustCount: bustIds.length,
  };
}
