/* Giorno 8 — task, soluzione e visualizzazione */
registerDay(8, {
  t: "Neve che sale",
  d: "Profondità della neve ogni ora. <b>P1:</b> quante volte supera la misura precedente. <b>P2:</b> lo stesso su somme mobili di 3.",
  ex: "199\n200\n208\n210\n200\n207\n240\n269\n260\n263",
  f: (s) => {
    const a = N(s);
    let p = 0,
      q = 0;
    for (let i = 1; i < a.length; i++) if (a[i] > a[i - 1]) p++;
    for (let i = 3; i < a.length; i++) if (a[i] > a[i - 3]) q++;
    return [p, q];
  },
  v: (s) => {
    const a = N(s),
      av = a.slice(2).map((v, i) => (a[i] + a[i + 1] + v) / 3),
      sr = av.map((v, i) => [i + 2, +v.toFixed(1)]);
    return (
      lineChart(
        [
          { name: tr("cRead"), pts: a, color: "#9be7ff" },
          { name: tr("cAvg3"), pts: sr, color: "#ffd166", dash: 1 },
        ],
        {
          xt: tr("axH"),
          yt: tr("axSnow"),
          dots: a.map((v, i) => (i && v > a[i - 1] ? "#2d9d6a" : "#e63946")),
        },
      ) + `<p class="note">${tr("v8")}</p>`
    );
  },
});
