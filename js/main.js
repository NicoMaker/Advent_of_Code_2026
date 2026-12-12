/* router, navigazione e avvio */
function route() {
  const m = /^#d(\d+)$/.exec(location.hash),
    n = m && +m[1],
    tag =
      n >= 1 && n <= D.length
        ? "aoc-day"
        : n > D.length && n <= 25
          ? "aoc-locked"
          : "aoc-tree",
    e = document.createElement(tag);
  if (tag != "aoc-tree") e.setAttribute("n", n);
  if (tag == "aoc-tree")
    document.getElementById("app").style.setProperty("--dx", "0px");
  document.getElementById("app").replaceChildren(e);
}
function go(n) {
  if (n < 1 || n > 25) return;
  const m = /^#d(\d+)$/.exec(location.hash);
  document
    .getElementById("app")
    .style.setProperty("--dx", m ? (n > +m[1] ? "46px" : "-46px") : "0px");
  location.hash = "d" + n;
}
addEventListener("hashchange", () => {
  route();
  scrollTo(0, 0);
});
document.addEventListener("langchange", route);
addEventListener("keydown", (e) => {
  const x = /^#d(\d+)$/.exec(location.hash);
  if (!x || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName)) return;
  if (e.key == "ArrowRight") go(+x[1] + 1);
  if (e.key == "ArrowLeft") go(+x[1] - 1);
});
/* scorri a sinistra/destra per cambiare giorno */
let sw = null;
addEventListener(
  "touchstart",
  (e) => {
    sw = e.target.closest("textarea,input,select,.strip,.viz,.ggrid,.grid")
      ? null
      : [e.touches[0].clientX, e.touches[0].clientY];
  },
  { passive: true },
);
addEventListener(
  "touchend",
  (e) => {
    const x = /^#d(\d+)$/.exec(location.hash);
    if (!sw || !x) return;
    const dx = e.changedTouches[0].clientX - sw[0],
      dy = e.changedTouches[0].clientY - sw[1];
    sw = null;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 50) go(+x[1] + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);

setLang(LANG);
