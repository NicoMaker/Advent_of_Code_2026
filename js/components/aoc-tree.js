/* <aoc-tree>: la Home — albero di Natale a 3 piani, max 5 palline per riga (piani: 1,2,3 · 2,3,4 · 5,5) */
const TREE_TIERS = [
  [1, 2, 3],
  [2, 3, 4],
  [5, 5],
];
/* sagoma da vero abete: rami a zig-zag sui lati e bordo inferiore a "frange" */
function branchy(t) {
  const e = DECOR[t].edge,
    L = [],
    R = [],
    N = 8;
  for (let i = 0; i <= N; i++) {
    const f = i / N,
      [a, b] = e(f),
      o = i % 2 ? 0 : 3.5;
    L.push([Math.max(0, a - o), f * 100]);
    R.push([Math.min(100, b + o), f * 100]);
  }
  const top =
    t == 2
      ? [
          [e(0)[0], 0],
          [e(0)[1], 0],
        ]
      : [[50, 0]];
  const bot = [];
  for (let i = 10; i >= 0; i--)
    bot.push([R[N][0] + (L[N][0] - R[N][0]) * (1 - i / 10), i % 2 ? 91 : 100]);
  const pts = [
    ...top.slice(0, 1),
    ...(top.length > 1 ? [top[1]] : []),
    ...R.slice(1),
    ...bot,
    ...L.slice(0, -1).reverse().slice(0, -1),
  ];
  return (
    "polygon(" +
    pts.map((p) => p[0].toFixed(1) + "% " + p[1].toFixed(1) + "%").join(",") +
    ")"
  );
}
customElements.define(
  "aoc-tree",
  class extends HTMLElement {
    connectedCallback() {
      let top = 25,
        h = `<h1>🎄 ${tr("title")} ${YEAR}</h1><p class="sub">${tr("pick", D.length, 25 - D.length)}</p>${D.length < 25 ? `<div class="nextbox">${tr("nextday")} ${D.length + 1} · <aoc-status n="${D.length + 1}"></aoc-status></div>` : ""}<aoc-links home></aoc-links><div class="xtree"><div class="star">⭐</div>`;
      TREE_TIERS.forEach((rows, t) => {
        h += `<div class="tier t${t}"><aoc-decor t="${t}"></aoc-decor>`;
        for (const c of rows) {
          h += '<div class="row">';
          // si numera dal basso: 1 alla base, 25 in punta
          top -= c;
          for (let i = 1; i <= c; i++)
            h += `<aoc-ornament n="${top + i}"></aoc-ornament>`;
          h += "</div>";
        }
        h += "</div>";
      });
      this.innerHTML =
        h +
        `<div class="trunk"></div><div class="gifts"><span>🎁</span><span>🎄</span><span>🎁</span></div><span class="side l1">⛄</span><span class="santa-w" title="Ho ho ho!">🎅<em>Ho ho ho!</em></span><span class="rudolph">🦌<b></b></span><span class="side l2">🔔</span><span class="side r1">🦌</span><span class="side r2">🧦</span><span class="side l3">🍬</span><span class="side r3">❄️</span></div><div class="lg"><span><i class="ready"></i>${tr("lgR")}</span><span><i class="dev"></i>${tr("lgD")} 🛠</span><span><i class="wait"></i>${tr("lgW")}</span></div><p class="legend">${tr("legend")}</p>`;
      this.querySelectorAll(".tier").forEach(
        (e, t) => (e.style.clipPath = branchy(t)),
      );
    }
  },
);
