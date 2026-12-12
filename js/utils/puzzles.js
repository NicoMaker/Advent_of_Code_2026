/* Logica dei puzzle condivisa */
/* logica condivisa */
const good1 = (w) =>
    (w.match(/[aeiou]/g) || []).length >= 3 &&
    /(.)\1/.test(w) &&
    !/ab|cd|pq|xy/.test(w),
  good2 = (w) => /(..).*\1/.test(w) && /(.).\1/.test(w);

const rng = (s) => L(s).map((l) => l.split(/[-,]/).map(Number));

const M = {
  R: [1, 0],
  E: [1, 0],
  L: [-1, 0],
  W: [-1, 0],
  U: [0, -1],
  N: [0, -1],
  D: [0, 1],
  S: [0, 1],
};

const walk = (s) => {
  let x = 0,
    y = 0,
    pts = [[0, 0]],
    v = new Set(["0,0"]),
    r = null;
  for (const l of L(s)) {
    const [a, b] = M[l[0]];
    for (let i = 0; i < +l.slice(1); i++) {
      x += a;
      y += b;
      const k = x + "," + y;
      if (r === null && v.has(k)) r = [x, y];
      v.add(k);
      pts.push([x, y]);
    }
  }
  return { pts, r, x, y };
};

const slope = (g, dx, dy) => {
  let x = 0,
    n = 0,
    p = [];
  for (let y = 0; y < g.length; y += dy) {
    const t = g[y][x % g[0].length] == "#";
    if (t) n++;
    p.push([x % g[0].length, y, t]);
    x += dx;
  }
  return { n, p };
};

const find6 = (a) => {
  let p = null,
    t = null;
  for (let i = 0; i < a.length; i++)
    for (let j = i + 1; j < a.length; j++) {
      if (a[i] + a[j] == 50 && !p) p = [a[i], a[j]];
      for (let k = j + 1; k < a.length; k++)
        if (a[i] + a[j] + a[k] == 50 && !t) t = [a[i], a[j], a[k]];
    }
  return { p, t };
};

const br = (l) => {
  const m = { ")": "(", "]": "[", "}": "{" },
    st = [];
  for (const c of l) {
    if ("([{".includes(c)) st.push(c);
    else if (st.pop() !== m[c]) return ["bad", 0];
  }
  return st.length ? ["inc", st.length] : ["ok", 0];
};

const low = (g) => {
  const o = new Set();
  g.forEach((r, y) =>
    r.forEach((h, x) => {
      if (
        [
          [0, 1],
          [0, -1],
          [1, 0],
          [-1, 0],
        ].every(([a, b]) => (g[y + b]?.[x + a] ?? 10) > h)
      )
        o.add(x + "," + y);
    }),
  );
  return o;
};

const freq = (s) => {
  const a = N(s.replace(/\+/g, ""));
  let f = 0,
    v = new Set([0]),
    r = "—",
    h = [0];
  for (let i = 0; i < 1e6 && r == "—"; i++) {
    f += a[i % a.length];
    h.push(f);
    if (v.has(f)) r = f;
    v.add(f);
  }
  return { a, r, h };
};

const deer = (s) => {
  const [T, ...r] = L(s);
  return {
    t: +T,
    R: r.map((l) => {
      const [n, a, b, c] = l.trim().split(/\s+/);
      return { n, q: [+a, +b, +c] };
    }),
  };
};

const dist = ([v, a, b], t) =>
  Math.floor(t / (a + b)) * v * a + Math.min(t % (a + b), a) * v;

/* Giro di Babbo Natale: "A to B = km" → percorso più corto e più lungo che tocca ogni città una volta */
const trip = (s) => {
  const E = new Map(),
    C = [];
  L(s).forEach((l) => {
    const m = l.match(/^(.+?)\s+(?:to|a)\s+(.+?)\s*=\s*(\d+)\s*$/i);
    if (!m) return;
    const a = m[1].trim(),
      b = m[2].trim();
    [a, b].forEach((c) => C.includes(c) || C.push(c));
    E.set(a + "\0" + b, +m[3]);
    E.set(b + "\0" + a, +m[3]);
  });
  if (C.length < 2) throw new Error("servono almeno 2 città");
  if (C.length > 9) throw new Error("massimo 9 città");
  let best = null,
    worst = null;
  const go = (path, legs, d) => {
    if (path.length == C.length) {
      const r = { d, path: path.slice(), legs: legs.slice() };
      if (!best || d < best.d) best = r;
      if (!worst || d > worst.d) worst = r;
      return;
    }
    for (const c of C) {
      const e = path.includes(c) ? undefined : E.get(path.at(-1) + "\0" + c);
      if (e === undefined) continue;
      path.push(c);
      legs.push(e);
      go(path, legs, d + e);
      path.pop();
      legs.pop();
    }
  };
  C.forEach((c) => go([c], [], 0));
  if (!best) throw new Error("nessun percorso completo");
  return { best, worst };
};
