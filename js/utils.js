const YEAR = 2026;
/* ===== utilità ===== */
const L = (s) => s.trim().split("\n"),
  N = (s) => L(s).map(Number),
  esc = (s) =>
    s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]);
const hb = (rows) => {
  const m = Math.max(...rows.map((r) => r[1]), 1);
  return rows
    .map(
      ([l, v]) =>
        `<div class="hb"><span style="min-width:70px">${esc(l)}</span><u style="width:${Math.max(3, (v / m) * 60)}%"></u><span>${v}</span></div>`,
    )
    .join("");
};
const spark = (a, c = "#ffd166") => {
  const mn = Math.min(...a),
    mx = Math.max(...a) || 1,
    r = mx - mn || 1,
    p = a
      .map(
        (v, i) =>
          `${(i / Math.max(a.length - 1, 1)) * 300},${75 - ((v - mn) / r) * 70}`,
      )
      .join(" ");
  return `<svg viewBox="0 0 300 80"><polyline points="${p}" fill="none" stroke="${c}" stroke-width="2"/></svg>`;
};
const grid = (rows, fn) =>
  `<div class="grid" style="grid-template-columns:repeat(${rows[0].length},1fr)">${rows
    .map((r, y) =>
      [...r]
        .map((c, x) => {
          const [t, cl, st] = fn(c, x, y);
          return `<i class="${cl || ""}" style="${st || ""}">${t}</i>`;
        })
        .join(""),
    )
    .join("")}</div>`;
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
      const [n, a, b, c] = l.split(" ");
      return { n, q: [+a, +b, +c] };
    }),
  };
};
const dist = ([v, a, b], t) =>
  Math.floor(t / (a + b)) * v * a + Math.min(t % (a + b), a) * v;

const D = []; // riempito da js/days/
const DAYTEXT = {}; // dati inseriti dall’utente per giorno
function registerDay(n, def) {
  D[n - 1] = def;
}

/* stato di un giorno: ready (pronto) · dev (sbloccato ma in sviluppo) · wait (non ancora aperto) */
const dayState = (n) => {
  const at = new Date(YEAR, 11, n);
  return {
    at,
    s: n <= D.length ? "ready" : Date.now() >= +at ? "dev" : "wait",
  };
};
const cd = (at) => {
  const s = Math.max(0, Math.floor((at - Date.now()) / 1e3));
  return [
    Math.floor(s / 86400),
    Math.floor((s % 86400) / 3600),
    Math.floor((s % 3600) / 60),
    s % 60,
  ];
};
const p2 = (v) => String(v).padStart(2, "0");
function every(el, fn) {
  fn();
  clearInterval(el._t);
  el._t = setInterval(() => {
    if (!el.isConnected) clearInterval(el._t);
    else fn();
  }, 1000);
}
/* mostra un risultato con animazione: i numeri "contano" fino al valore */
function pop(el, v) {
  v = String(v);
  clearInterval(el._c);
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
  if (
    !/^-?\d{1,9}$/.test(v) ||
    matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    el.textContent = v;
    return;
  }
  const to = +v,
    t0 = performance.now();
  el._c = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / 600),
      e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(to * e);
    if (k >= 1) {
      clearInterval(el._c);
      el.textContent = v;
    }
  }, 30);
}
