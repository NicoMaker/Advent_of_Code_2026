/* Registro dei giorni, stato e animazioni */
const D = [];

// riempito da js/days/
const DAYTEXT = {};

// dati inseriti dall’utente per giorno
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

/* i dati inseriti restano salvati nel browser (un giorno alla volta) */
const saved = (n) => {
  try {
    return localStorage.getItem("aoc-data-" + n);
  } catch (e) {
    return null;
  }
};
const save = (n, t) => {
  try {
    t == null
      ? localStorage.removeItem("aoc-data-" + n)
      : localStorage.setItem("aoc-data-" + n, t);
  } catch (e) {}
};
