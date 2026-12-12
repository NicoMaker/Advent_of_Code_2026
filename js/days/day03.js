/* Giorno 3 — task, soluzione e visualizzazione */
registerDay(3, {
  t: "Parole buone e cattive",
  d: '<b>P1:</b> "buona" se ha ≥3 vocali, una doppia lettera e nessuna tra <i>ab, cd, pq, xy</i>. <b>P2:</b> buona se ha una coppia di lettere ripetuta 2 volte e una lettera ripetuta con una in mezzo.',
  ex: "ugknbfddgicrmopn\naaa\njchzalrnumimnmhp\nqjhvhtzxzqqjkmpb\nxxyxx\nhaegwjzuvuyypxyu",
  f: (s) => [L(s).filter(good1).length, L(s).filter(good2).length],
  v: (s) => {
    const w = L(s),
      c = (f) => w.filter(f).length;
    return (
      donut([
        {
          label: tr("cBoth"),
          value: c((x) => good1(x) && good2(x)),
          color: "#ffd166",
        },
        {
          label: tr("cO1"),
          value: c((x) => good1(x) && !good2(x)),
          color: "#2d9d6a",
        },
        {
          label: tr("cO2"),
          value: c((x) => !good1(x) && good2(x)),
          color: "#9be7ff",
        },
        {
          label: tr("cNone"),
          value: c((x) => !good1(x) && !good2(x)),
          color: "#e63946",
        },
      ]) +
      `<div class="wl" style="margin-top:12px">${w.map((x) => `<i class="${good2(x) ? "hot" : good1(x) ? "ok" : "no"}">${esc(x)}</i>`).join("")}</div><p class="note">${tr("v3")}</p>` +
      trend(
        "l3",
        [
          { name: tr("p1"), pts: running(w.map(good1)), color: "#2d9d6a" },
          {
            name: tr("p2"),
            pts: running(w.map(good2)),
            color: "#ffd166",
            dash: 1,
          },
        ],
        { xt: tr("axWord") },
      )
    );
  },
});
