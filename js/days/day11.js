/* Giorno 11 — task, soluzione e visualizzazione */
registerDay(11, {
  t: "La corsa delle renne",
  d: "Prima riga: durata in secondi. Poi <code>Nome velocità corsa riposo</code>. <b>P1:</b> distanza della vincitrice. <b>P2:</b> punti del vincitore se ogni secondo la renna in testa prende 1 punto.",
  ex: "1000\nRudolph 14 10 127\nDasher 16 11 162",
  f: (s) => {
    const { t, R } = deer(s),
      pt = R.map(() => 0);
    for (let i = 1; i <= t; i++) {
      const x = R.map((r) => dist(r.q, i)),
        m = Math.max(...x);
      x.forEach((e, j) => e == m && pt[j]++);
    }
    return [Math.max(...R.map((r) => dist(r.q, t))), Math.max(...pt)];
  },
  v: (s) => {
    const { t, R } = deer(s),
      S = R.map((r, j) => ({
        name: r.n,
        color: PAL[j % PAL.length],
        pts: Array.from({ length: 26 }, (_, i) => {
          const tt = Math.round((t * i) / 25);
          return [tt, dist(r.q, tt)];
        }),
      }));
    /* classifica a punti (Parte 2), campionata in 26 istanti */
    const pt = R.map(() => 0),
      P = R.map(() => [[0, 0]]),
      step = Math.max(1, Math.round(t / 25));
    for (let i = 1; i <= t; i++) {
      const x = R.map((r) => dist(r.q, i)),
        m = Math.max(...x);
      x.forEach((e, j) => e == m && pt[j]++);
      if (i % step == 0 || i == t) P.forEach((p, j) => p.push([i, pt[j]]));
    }
    return (
      lineChart(S, { xt: tr("axSec"), yt: "km", zero: 1 }) +
      barChart(
        R.map((r, j) => ({
          label: r.n,
          value: dist(r.q, t),
          color: PAL[j % PAL.length],
        })),
      ) +
      `<p class="note">${tr("v11", t)}</p>` +
      trend(
        "l11",
        R.map((r, j) => ({
          name: esc(r.n),
          color: PAL[j % PAL.length],
          pts: P[j],
        })),
        { xt: tr("axSec") },
      )
    );
  },
});
