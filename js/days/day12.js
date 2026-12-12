/* Giorno 12 — task, soluzione e visualizzazione */
registerDay(12, {
  t: "Il giro di Babbo Natale",
  d: "Ogni riga è una tappa: <code>Roma a Milano = 464</code> (km). Babbo Natale parte da una città qualsiasi e le visita tutte una sola volta (massimo 9 città). <b>P1:</b> lunghezza del percorso più corto. <b>P2:</b> lunghezza del più lungo.",
  ex: "Roma a Milano = 464\nRoma a Napoli = 518\nMilano a Napoli = 141",
  exen: "Rome to Milan = 464\nRome to Naples = 518\nMilan to Naples = 141",
  f: (s) => {
    const { best, worst } = trip(s);
    return [best.d, worst.d];
  },
  v: (s) => {
    const { best, worst } = trip(s),
      show = (k, r, color) =>
        `<p class="note"><b>${tr(k)}</b> · ${r.d} km<br>${r.path.map(esc).join(" → ")}</p>` +
        barChart(
          r.legs.map((value, i) => ({
            label: `${i + 1}. ${r.path[i + 1].slice(0, 8)}`,
            value,
            color,
          })),
        );
    return (
      show("v12s", best, "#2a9d8f") +
      show("v12l", worst, "#e63946") +
      trend(
        "l12",
        [
          [best, "v12s", "#2a9d8f"],
          [worst, "v12l", "#e63946"],
        ].map(([r, label, color]) => ({
          name: tr(label),
          pts: [[0, 0], ...running(r.legs)],
          color,
        })),
        { xt: tr("axLeg"), yt: "km" },
      )
    );
  },
});
