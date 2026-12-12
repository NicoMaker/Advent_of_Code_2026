/* Costanti e parsing dell’input */
const YEAR = 2026;

/* ===== utilità ===== */
const L = (s) =>
    s
      .trim()
      .split(/\r?\n/)
      .map((x) => x.trimEnd()),
  N = (s) => L(s).map(Number),
  esc = (s) =>
    s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]);

/* mappa di cifre 0-9: ignora tutto ciò che non è una cifra e riempie le righe corte */
const digitMap = (s) => {
  const r = L(s)
      .map((x) => x.replace(/\D/g, ""))
      .filter(Boolean),
    w = Math.max(0, ...r.map((x) => x.length));
  return r.map((x) => x.padEnd(w, "9"));
};

const p2 = (v) => String(v).padStart(2, "0");
