/* Giorno 9 — task, soluzione e visualizzazione */
registerDay(9, {
  t: "Colline di regali",
  d: "Mappa altezze (0-9). Un <i>punto basso</i> è più basso dei 4 vicini. <b>P1:</b> quanti sono. <b>P2:</b> somma di (altezza+1).",
  ex: "2199943210\n3987894921\n9856789892\n8767896789\n9899965678",
  f: (s) => {
    const g = digitMap(s).map((r) => [...r].map(Number));
    let r = 0;
    const l = low(g);
    l.forEach((k) => {
      const [x, y] = k.split(",");
      r += g[y][x] + 1;
    });
    return [l.size, r];
  },
  v: (s) => {
    const g = digitMap(s).map((r) => [...r].map(Number)),
      l = low(g),
      h = Array(10).fill(0);
    g.flat().forEach((v) => h[v]++);
    return (
      grid(digitMap(s), (c, x, y) => [
        c,
        l.has(x + "," + y) ? "hot" : "",
        `background:hsl(150 45% ${12 + c * 5}%)`,
      ]) +
      `<p class="note">${tr("hHist")}</p>` +
      colChart(h, {
        labels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        colors: h.map((_, i) => `hsl(150 50% ${28 + i * 4}%)`),
      }) +
      trend(
        "l9",
        [
          ["l9max", "#e63946", (r) => Math.max(...r)],
          [
            "lAvg",
            "#ffd166",
            (r) => +(r.reduce((a, v) => a + v, 0) / r.length).toFixed(1),
          ],
          ["l9min", "#9be7ff", (r) => Math.min(...r)],
        ].map(([label, color, fn]) => ({
          name: tr(label),
          pts: g.map((r, y) => [y + 1, fn(r)]),
          color,
        })),
        { xt: tr("axRow") },
      )
    );
  },
});
