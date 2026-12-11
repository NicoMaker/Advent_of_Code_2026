/* Giorno 10 — task, soluzione e visualizzazione */
registerDay(10, {
  t: "La frequenza delle campanelle",
  d: "Variazioni <code>+3</code>, <code>-2</code>… <b>P1:</b> frequenza finale da 0. <b>P2:</b> prima frequenza raggiunta due volte (la lista si ripete).",
  ex: "+3\n+3\n+4\n-2\n-4",
  f: (s) => {
    const q = freq(s);
    return [q.a.reduce((x, y) => x + y, 0), q.r];
  },
  v: (s) => {
    const q = freq(s),
      h = q.h.slice(0, 150),
      mk =
        q.h.length - 1 < 150
          ? [{ x: q.h.length - 1, y: q.r, label: String(q.r) }]
          : [];
    return (
      lineChart([{ name: tr("axFreq"), pts: h, color: "#e63946" }], {
        xt: tr("axStep"),
        yt: tr("axFreq"),
        marks: mk,
      }) + `<p class="note">${tr("v10", q.r)}</p>`
    );
  },
});
