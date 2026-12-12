/* Giorno 4 — task, soluzione e visualizzazione */
registerDay(4, {
  t: "Doppioni nei turni",
  d: "Ogni riga: due turni <code>a-b,c-d</code>. <b>P1:</b> coppie in cui un turno contiene l’altro. <b>P2:</b> coppie che si sovrappongono.",
  ex: "2-4,6-8\n2-3,4-5\n5-7,7-9\n2-8,3-7\n6-6,4-6\n2-6,4-8",
  f: (s) => {
    const p = rng(s);
    return [
      p.filter(([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b))
        .length,
      p.filter(([a, b, c, d]) => a <= d && c <= b).length,
    ];
  },
  v: (s) => {
    const p = rng(s);
    const inside = ([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b),
      over = ([a, b, c, d]) => a <= d && c <= b;
    return (
      rangeChart(p, ([a, b, c, d]) =>
        (a <= c && b >= d) || (c <= a && d >= b)
          ? "c"
          : a <= d && c <= b
            ? "o"
            : "",
      ) +
      `<p class="note">${tr("v4")}</p>` +
      trend(
        "l4",
        [
          {
            name: tr("rangeContained"),
            pts: running(p.map(inside)),
            color: "#ffd166",
          },
          {
            name: tr("rangeOverlap"),
            pts: running(p.map(over)),
            color: "#2a9d8f",
            dash: 1,
          },
        ],
        { xt: tr("axPair") },
      )
    );
  },
});
