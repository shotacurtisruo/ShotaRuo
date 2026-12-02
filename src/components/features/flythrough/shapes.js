/* Wireframe props for the flythrough world.
   Unit-sized vertices (z up, 0 = ground) and edge index pairs;
   `size` scales them, `lift` raises them off the ground,
   `offset` is the distance from the page edge. */

const PHI = (1 + Math.sqrt(5)) / 2;

const icosahedron = (() => {
  const v = [];
  [-1, 1].forEach((a) => [-1, 1].forEach((b) => {
    v.push([0, a, b * PHI], [a, b * PHI, 0], [b * PHI, 0, a]);
  }));
  const verts = v.map(([x, y, z]) => [x / PHI, y / PHI, z / PHI + 1]);
  const edges = [];
  for (let i = 0; i < v.length; i++) {
    for (let j = i + 1; j < v.length; j++) {
      const d = Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1], v[i][2] - v[j][2]);
      if (Math.abs(d - 2) < 0.01) edges.push([i, j]);
    }
  }
  return { verts, edges };
})();

const box = (w, d, h, z0 = 0) => {
  const verts = [];
  [z0, z0 + h].forEach((z) => {
    verts.push([-w, -d, z], [w, -d, z], [w, d, z], [-w, d, z]);
  });
  const edges = [];
  for (let i = 0; i < 4; i++) {
    edges.push([i, (i + 1) % 4], [i + 4, ((i + 1) % 4) + 4], [i, i + 4]);
  }
  return { verts, edges };
};

const merge = (...parts) => {
  const verts = [];
  const edges = [];
  parts.forEach((p) => {
    const base = verts.length;
    verts.push(...p.verts);
    p.edges.forEach(([a, b]) => edges.push([a + base, b + base]));
  });
  return { verts, edges };
};

const tower = merge(box(1, 1, 1.6), box(0.75, 0.75, 1.2, 1.6), box(0.45, 0.45, 1.4, 2.8));

const ring = (() => {
  const n = 28;
  const verts = [];
  const edges = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    verts.push([Math.cos(a), 0, Math.sin(a) + 1.2], [Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7 + 1.2]);
    edges.push([i * 2, ((i + 1) % n) * 2], [i * 2 + 1, ((i + 1) % n) * 2 + 1], [i * 2, i * 2 + 1]);
  }
  return { verts, edges };
})();

const stairs = merge(box(1.2, 0.5, 0.4), box(0.9, 0.5, 0.4, 0.4), box(0.6, 0.5, 0.4, 0.8), box(0.3, 0.5, 0.4, 1.2));

export const SHAPES = [
  { ...icosahedron, size: 120, lift: 0, offset: 380 },
  { ...tower, size: 70, lift: 0, offset: 330 },
  { ...ring, size: 110, lift: 0, offset: 420 },
  { ...stairs, size: 110, lift: 0, offset: 360 },
  { ...icosahedron, size: 90, lift: 40, offset: 300 },
  { ...tower, size: 60, lift: 0, offset: 450 },
  { ...ring, size: 90, lift: 0, offset: 340 },
  { ...stairs, size: 90, lift: 0, offset: 420 },
];
