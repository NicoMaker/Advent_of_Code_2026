/* Giorno 7 — task, soluzione e visualizzazione */
registerDay(7, {
  t: "Parentesi del pacco",
  d: "Righe di <code>()[]{}</code>. <b>P1:</b> righe bilanciate. <b>P2:</b> tra le incomplete (senza errori), la mediana delle parentesi mancanti.",
  ex: "([]{})\n[(])\n(((\n{[(\n{}[\n(()",
  f: (s) => {
    const r = L(s).map(br),
      i = r
        .filter((x) => x[0] == "inc")
        .map((x) => x[1])
        .sort((a, b) => a - b);
    return [
      r.filter((x) => x[0] == "ok").length,
      i.length ? i[i.length >> 1] : 0,
    ];
  },
  v: (s) => {
    const r = L(s).map(br),
      c = (k) => r.filter((x) => x[0] == k).length;
    return (
      donut([
        { label: tr("cOk"), value: c("ok"), color: "#2d9d6a" },
        { label: tr("cBad"), value: c("bad"), color: "#e63946" },
        { label: tr("cInc"), value: c("inc"), color: "#ffd166" },
      ]) +
      '<div style="margin-top:12px">' +
      L(s)
        .map((l) => {
          const [k, n] = br(l);
          return `<div class="hb"><i class="${k == "ok" ? "ok" : k == "bad" ? "no" : "hot"}" style="font-style:normal;padding:0 8px;border-radius:99px">${k == "ok" ? "✅" : k == "bad" ? "❌" : "➕" + n}</i><code>${esc(l)}</code></div>`;
        })
        .join("") +
      "</div>" +
      trend(
        "l7",
        [
          ["ok", "cOk", "#2d9d6a"],
          ["bad", "cBad", "#e63946"],
          ["inc", "cInc", "#ffd166"],
        ].map(([k, label, color]) => ({
          name: tr(label),
          pts: running(r.map((x) => x[0] == k)),
          color,
        })),
        { xt: tr("axRow") },
      )
    );
  },
});
