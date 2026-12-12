/* Moduli facili: ogni giorno ha il suo modulo guidato (nessun formato da conoscere).
   Il modulo scrive il testo "tecnico" nella textarea avanzata e il risultato si aggiorna da solo. */
const FORMS = {},
  nums = (s) => s.split(/[ ,]+/).filter(Boolean);
const lines = (t) => (t.trim() ? t.trim().split("\n") : []);
const rowsTxt = (f) => ({
  to: (s) =>
    s.rows
      .map((r) => String(r[0]).trim())
      .filter(Boolean)
      .join("\n"),
  from: (t) => ({ rows: lines(t).map((l) => [l]) }),
  ...f,
});
FORMS[1] = {
  groups: 1,
  add: "+ Aggiungi una renna",
  addItem: "+ Aggiungi un carico",
  item: "Carico",
  tag: (i) => "🦌 " + (i + 1),
  to: (s) =>
    s.groups
      .map((g) => g.filter((v) => String(v).trim() !== "").join("\n"))
      .filter(Boolean)
      .join("\n\n"),
  from: (t) => ({
    groups: t.trim()
      ? t
          .trim()
          .split(/\n\s*\n/)
          .map((b) =>
            b
              .split("\n")
              .map((v) => v.trim())
              .filter(Boolean),
          )
      : [[]],
  }),
};
FORMS[2] = {
  add: "+ Aggiungi un movimento",
  cols: [
    {
      t: "sel",
      l: "Direzione",
      o: [
        ["R", "➡ Destra"],
        ["L", "⬅ Sinistra"],
        ["U", "⬆ Su"],
        ["D", "⬇ Giù"],
      ],
      d: "R",
    },
    { t: "num", l: "Passi", d: "1" },
  ],
  to: (s) => s.rows.map((r) => r[0] + (r[1] || 0)).join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => [
      { E: "R", W: "L", N: "U", S: "D" }[l[0]] || l[0],
      l.slice(1),
    ]),
  }),
};
FORMS[3] = rowsTxt({
  add: "+ Aggiungi una parola",
  cols: [{ t: "txt", l: "Parola", ph: "es. regalo", d: "" }],
});
FORMS[4] = {
  add: "+ Aggiungi una coppia di turni",
  tag: (i) => i + 1,
  cols: [
    { t: "num", l: "Elfo A da", d: "1" },
    { t: "num", l: "a", d: "5" },
    { t: "num", l: "Elfo B da", d: "3" },
    { t: "num", l: "a", d: "8" },
  ],
  to: (s) => s.rows.map((r) => `${r[0]}-${r[1]},${r[2]}-${r[3]}`).join("\n"),
  from: (t) => ({ rows: lines(t).map((l) => l.split(/[-,]/)) }),
};
FORMS[5] = {
  grid: 1,
  vals: [".", "#"],
  show: { ".": "", "#": "🎄" },
  def: ["..#.", "#...", ".#..", "...#"],
  hint: "Tocca una casella per mettere o togliere un abete 🎄, oppure scrivi la mappa qui sotto (. = vuoto, # = abete).",
  write: "✍️ Scrivi o incolla la mappa: . = vuoto, # = abete",
};
FORMS[6] = rowsTxt({
  add: "+ Aggiungi un numero",
  cols: [{ t: "num", l: "Numero", d: "" }],
});
FORMS[7] = rowsTxt({
  add: "+ Aggiungi una riga",
  cols: [{ t: "br", l: "Tocca le parentesi", d: "" }],
});
FORMS[8] = rowsTxt({
  add: "+ Aggiungi una misura",
  tag: (i) => "❄ " + (i + 1),
  cols: [{ t: "num", l: "Profondità neve", d: "" }],
});
FORMS[9] = {
  grid: 1,
  vals: [..."0123456789"],
  show: {},
  def: ["2199", "3987", "9856"],
  hint: "✍️ Scrivi un numero (0–9) in ogni casella: dopo la cifra passi alla successiva. Frecce ← ↑ → ↓ per muoverti, oppure tocca una casella per cambiare cifra. Più sotto puoi anche incollare tutta la mappa.",
  write:
    "✍️ Scrivi o incolla la mappa: una riga di cifre per ogni riga (es. 2199943210)",
};
FORMS[10] = {
  add: "+ Aggiungi una variazione",
  cols: [
    {
      t: "sel",
      l: "Segno",
      o: [
        ["+", "➕ Sale"],
        ["-", "➖ Scende"],
      ],
      d: "+",
    },
    { t: "num", l: "Di quanto", d: "1" },
  ],
  to: (s) => s.rows.map((r) => r[0] + Math.abs(r[1] || 0)).join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => [
      l[0] == "-" ? "-" : "+",
      l.replace(/^[+-]/, ""),
    ]),
  }),
};
FORMS[11] = {
  head: { l: "Durata della gara (secondi)", def: "1000" },
  add: "+ Aggiungi una renna",
  tag: (i) => "🦌 " + (i + 1),
  cols: [
    { t: "txt", l: "Nome", d: "Renna" },
    { t: "num", l: "Velocità (km/s)", d: "10" },
    { t: "num", l: "Secondi di corsa", d: "10" },
    { t: "num", l: "Secondi di riposo", d: "100" },
  ],
  to: (s) =>
    s.head +
    "\n" +
    s.rows
      .map((r) =>
        [
          (r[0] || "Renna").trim().replace(/\s+/g, "_"),
          r[1] || 0,
          r[2] || 1,
          r[3] || 0,
        ].join(" "),
      )
      .join("\n"),
  from: (t) => {
    const [h, ...r] = lines(t);
    return { head: h || "1000", rows: r.map((l) => l.split(" ")) };
  },
};
FORMS[12] = {
  add: "+ Aggiungi una tappa",
  tag: (i) => "📍 " + (i + 1),
  cols: [
    { t: "txt", l: "Da", d: "" },
    { t: "txt", l: "A", d: "" },
    { t: "num", l: "Distanza (km)", d: "" },
  ],
  to: (s) =>
    s.rows
      .filter((r) => (r[0] || "").trim() && (r[1] || "").trim())
      .map(
        (r) =>
          `${r[0].trim()} ${LANG == "en" ? "to" : "a"} ${r[1].trim()} = ${r[2] || 0}`,
      )
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const m = l.match(/^(.+?)\s+(?:to|a)\s+(.+?)\s*=\s*(\d+)\s*$/i);
      return m ? [m[1].trim(), m[2].trim(), m[3]] : ["", "", ""];
    }),
  }),
};
