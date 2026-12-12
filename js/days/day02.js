/* Giorno 2 — task, soluzione e visualizzazione */
registerDay(2, {
  t: "La slitta sbanda",
  d: "Istruzioni tipo <code>R5</code> (R/E, L/W, U/N, D/S). <b>P1:</b> distanza di Manhattan finale. <b>P2:</b> distanza del primo punto visitato due volte.",
  ex: "R5\nU3\nL3\nD6",
  f: (s) => {
    const w = walk(s);
    return [
      Math.abs(w.x) + Math.abs(w.y),
      w.r ? Math.abs(w.r[0]) + Math.abs(w.r[1]) : "—",
    ];
  },
  v: (s) => {
    const { pts, r, x, y } = walk(s),
      X = pts.map((p) => p[0]),
      Y = pts.map((p) => p[1]),
      a = Math.min(...X) - 1,
      b = Math.min(...Y) - 1,
      w = Math.max(...X) - a + 1,
      h = Math.max(...Y) - b + 1;
    let g = "";
    for (let i = 0; i <= w; i++)
      g += `<line class="gl" x1="${i}" y1="0" x2="${i}" y2="${h}" vector-effect="non-scaling-stroke"/>`;
    for (let j = 0; j <= h; j++)
      g += `<line class="gl" x1="0" y1="${j}" x2="${w}" y2="${j}" vector-effect="non-scaling-stroke"/>`;
    return (
      `<svg class="ch" viewBox="0 0 ${w} ${h}">${g}<polyline points="${pts.map((p) => p[0] - a + "," + (p[1] - b)).join(" ")}" fill="none" stroke="#ffd166" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${-a}" cy="${-b}" r=".4" fill="#2a9d8f"/><circle cx="${x - a}" cy="${y - b}" r=".4" fill="#e63946"/>${r ? `<circle cx="${r[0] - a}" cy="${r[1] - b}" r=".55" fill="none" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/>` : ""}</svg><p class="note">${tr("v2")}</p>` +
      trend(
        "l2",
        [
          {
            name: tr("l2dist"),
            pts: pts.map((p) => Math.abs(p[0]) + Math.abs(p[1])),
            color: "#ffd166",
          },
        ],
        { xt: tr("axStep") },
      )
    );
  },
});
