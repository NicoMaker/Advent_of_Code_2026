/* Lingua corrente e funzioni di traduzione */
let LANG = (() => {
  try {
    const s = localStorage.getItem("aoc-lang");
    if (s == "it" || s == "en") return s;
  } catch (e) {}
  return /^en/i.test(globalThis.navigator?.language || "") ? "en" : "it";
})();

const tr = (k, ...a) => {
  let s = UI[LANG][k] ?? UI.it[k] ?? k;
  a.forEach((v, i) => (s = s.split("{" + i + "}").join(v)));
  return s;
};

const fx = (s) => (LANG == "en" ? (FORM_EN[s] ?? s) : s);

function lockMsg(n) {
  const now = new Date(),
    t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()),
    k = Math.round((new Date(YEAR, 11, n) - t0) / 864e5);
  return k > 1
    ? tr("lock", n, k, YEAR)
    : k == 1
      ? tr("lock1", n, YEAR)
      : tr("dev", n);
}

function setLang(l) {
  LANG = l;
  try {
    localStorage.setItem("aoc-lang", l);
  } catch (e) {}
  document.documentElement.lang = l;
  document.title = tr("title") + " " + YEAR;
  document.dispatchEvent(new Event("langchange"));
}

const dh = (n, i) => DAYHELP[n][i * 2 + (LANG == "en" ? 1 : 0)];
