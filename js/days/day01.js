/* Giorno 1 — task, soluzione e visualizzazione */
registerDay(1, {
  t: "Le calorie delle renne",
  d: "Ogni gruppo (separato da riga vuota) è il carico di una renna. <b>P1:</b> il carico più pesante. <b>P2:</b> la somma dei 3 più pesanti.",
  ex: "1000\n2000\n3000\n\n4000\n\n5000\n6000\n\n7000\n8000\n9000\n\n10000",
  f: (s) => {
    const g = s
      .trim()
      .split(/\n\s*\n/)
      .map((b) => b.split("\n").reduce((a, x) => a + +x, 0))
      .sort((a, b) => b - a);
    return [g[0], g[0] + (g[1] || 0) + (g[2] || 0)];
  },
  v: (s) => {
    const g = s
      .trim()
      .split(/\n\s*\n/)
      .map((b, i) => ({
        label: "🦌 " + (i + 1),
        value: b.split("\n").reduce((a, x) => a + +x, 0),
      }))
      .sort((a, b) => b.value - a.value);
    g.forEach((r, i) => (r.color = i < 3 ? "#ffd166" : "#2a9d8f"));
    return barChart(g) + `<p class="note">${tr("v1")}</p>`;
  },
});
