/* Piccoli helper di rendering */
const hb = (rows) => {
  const m = Math.max(...rows.map((r) => r[1]), 1);
  return rows
    .map(
      ([l, v]) =>
        `<div class="hb"><span style="min-width:70px">${esc(l)}</span><u style="width:${Math.max(3, (v / m) * 60)}%"></u><span>${v}</span></div>`,
    )
    .join("");
};

const spark = (a, c = "#ffd166") => {
  const mn = Math.min(...a),
    mx = Math.max(...a) || 1,
    r = mx - mn || 1,
    p = a
      .map(
        (v, i) =>
          `${(i / Math.max(a.length - 1, 1)) * 300},${75 - ((v - mn) / r) * 70}`,
      )
      .join(" ");
  return `<svg viewBox="0 0 300 80"><polyline points="${p}" fill="none" stroke="${c}" stroke-width="2"/></svg>`;
};

const grid = (rows, fn) =>
  `<div class="grid" style="grid-template-columns:repeat(${rows[0].length},1fr)">${rows
    .map((r, y) =>
      [...r]
        .map((c, x) => {
          const [t, cl, st] = fn(c, x, y);
          return `<i class="${cl || ""}" style="${st || ""}">${t}</i>`;
        })
        .join(""),
    )
    .join("")}</div>`;
