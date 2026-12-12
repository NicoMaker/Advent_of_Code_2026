/* Giorno 5 — task, soluzione e visualizzazione */
registerDay(5, {
  t: "Slalom tra gli abeti",
  d: "Mappa infinita a destra: <code>#</code> è un abete. <b>P1:</b> abeti incontrati con pendenza (3,1). <b>P2:</b> prodotto dei conteggi per (1,1) (3,1) (5,1) (7,1) (1,2).",
  ex: "..##.......\n#...#...#..\n.#....#..#.\n..#.#...#.#\n.#...##..#.\n..#.##.....\n.#.#.#....#\n.#........#\n#.##...#...\n#...##....#\n.#..#...#.#",
  f: (s) => {
    const g = L(s);
    return [
      slope(g, 3, 1).n,
      [
        [1, 1],
        [3, 1],
        [5, 1],
        [7, 1],
        [1, 2],
      ].reduce((a, [x, y]) => a * slope(g, x, y).n, 1),
    ];
  },
  v: (s) => {
    const g = L(s),
      p = new Map(slope(g, 3, 1).p.map(([x, y, t]) => [x + "," + y, t])),
      sl = [
        [1, 1],
        [3, 1],
        [5, 1],
        [7, 1],
        [1, 2],
      ];
    return (
      grid(g, (c, x, y) => {
        const k = p.get(x + "," + y);
        return k === undefined
          ? [c == "#" ? "🎄" : "", ""]
          : [k ? "💥" : "⛷", k ? "no" : "ok"];
      }) +
      `<p class="note">${tr("v5")}</p>` +
      colChart(
        sl.map(([x, y]) => slope(g, x, y).n),
        {
          labels: sl.map(([x, y]) => x + "," + y),
          colors: sl.map((q, i) => (i == 1 ? "#ffd166" : "#2a9d8f")),
        },
      ) +
      trend(
        "l5",
        sl.map(([dx, dy], i) => {
          let n = 0;
          return {
            name: `(${dx},${dy})`,
            pts: slope(g, dx, dy).p.map(([, y, t]) => [y + 1, (n += +t)]),
            color: PAL[i],
          };
        }),
        { xt: tr("axRow") },
      )
    );
  },
});
