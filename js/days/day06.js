/* Giorno 6 — task, soluzione e visualizzazione */
registerDay(6, {
  t: "Il budget dei regali",
  d: "Trova i numeri che sommano a <b>50</b>. <b>P1:</b> prodotto dei due. <b>P2:</b> prodotto dei tre.",
  ex: "10\n25\n15\n5\n35\n20\n30",
  f: (s) => {
    const { p, t } = find6(N(s));
    return [p ? p[0] * p[1] : "—", t ? t[0] * t[1] * t[2] : "—"];
  },
  v: (s) => {
    const a = N(s),
      { p, t } = find6(a);
    return (
      colChart(a, {
        labels: a,
        colors: a.map((n) =>
          t && t.includes(n)
            ? "#ffd166"
            : p && p.includes(n)
              ? "#2d9d6a"
              : "#6c8579",
        ),
      }) +
      `<p class="note">${tr("v6")}</p>` +
      trend("l6", [{ name: tr("l6tot"), pts: running(a), color: "#ffd166" }], {
        xt: tr("axNum"),
      })
    );
  },
});
