/* Grafici SVG riutilizzabili: lineChart, barChart, colChart, donut, rangeChart */
const PAL = ["#ffd166", "#2a9d8f", "#e63946", "#9be7ff", "#c77dff", "#ffa94d"];
let CHN = 0;
const tk = (mn, mx, n = 4) => {
  const r = mx - mn || 1,
    raw = r / n,
    m = 10 ** Math.floor(Math.log10(raw)),
    st = [1, 2, 5, 10].find((k) => k * m >= raw) * m,
    a = Math.floor(mn / st) * st,
    b = Math.ceil(mx / st) * st,
    o = [];
  for (let v = a; v <= b + st / 2; v += st) o.push(+v.toFixed(10));
  return o;
};
const fmt = (v) =>
  Math.abs(v) >= 1e4 ? +(v / 1e3).toFixed(1) + "k" : String(v);
const legend = (a) =>
  `<div class="lgs">${a.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join("")}</div>`;
function lineChart(S, o = {}) {
  const W = 320,
    H = 190,
    l = 40,
    r = 12,
    t = 14,
    b = 28,
    iw = W - l - r,
    ih = H - t - b,
    id = "g" + ++CHN;
  const P = S.map((s) => s.pts.map((p, i) => (Array.isArray(p) ? p : [i, p]))),
    all = P.flat(),
    xs = all.map((p) => p[0]),
    ys = all.map((p) => p[1]);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    Y = tk(o.zero ? Math.min(0, ...ys) : Math.min(...ys), Math.max(...ys)),
    y0 = Y[0],
    y1 = Y[Y.length - 1];
  const sx = (x) => l + (x1 == x0 ? 0.5 : (x - x0) / (x1 - x0)) * iw,
    sy = (y) => t + ih - ((y - y0) / (y1 - y0 || 1)) * ih;
  /* se i dati sono interi, niente tacche con la virgola */
  const whole = ys.every(Number.isInteger);
  let g = Y.filter((v) => !whole || Number.isInteger(v))
    .map(
      (v) =>
        `<line class="gl" x1="${l}" x2="${W - r}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${l - 5}" y="${sy(v) + 3}" text-anchor="end">${fmt(v)}</text>`,
    )
    .join("");
  g += tk(x0, x1, 4)
    .filter((v) => v >= x0 && v <= x1 && Number.isInteger(v))
    .map(
      (v) =>
        `<text x="${sx(v)}" y="${H - 12}" text-anchor="middle">${fmt(v)}</text>`,
    )
    .join("");
  if (o.xt)
    g += `<text x="${W - r}" y="${H - 1}" text-anchor="end">${o.xt}</text>`;
  if (o.yt) g += `<text x="2" y="9">${o.yt}</text>`;
  P.forEach((p, i) => {
    const c = S[i].color || PAL[i % PAL.length],
      d = p
        .map(
          (q, j) =>
            (j ? "L" : "M") + sx(q[0]).toFixed(1) + "," + sy(q[1]).toFixed(1),
        )
        .join("");
    if (S.length == 1)
      g += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${sx(p[p.length - 1][0])},${t + ih}L${sx(p[0][0])},${t + ih}Z" fill="url(#${id})"/>`;
    g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" ${S[i].dash ? 'stroke-dasharray="5 4"' : 'pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1;animation:draw 1.2s forwards"'}/>`;
    if (p.length <= 40)
      p.forEach(
        (q, j) =>
          (g += `<circle cx="${sx(q[0])}" cy="${sy(q[1])}" r="3.2" fill="${(o.dots && i == 0 && o.dots[j]) || c}" stroke="#0b1a14" stroke-width="1"/>`),
      );
  });
  (o.marks || []).forEach(
    (m) =>
      (g += `<circle cx="${sx(m.x)}" cy="${sy(m.y)}" r="6" fill="none" stroke="#fff" stroke-width="2"/><text class="vt" x="${Math.min(sx(m.x), W - 30)}" y="${sy(m.y) - 10}" text-anchor="middle">${m.label}</text>`),
  );
  return (
    `<svg class="ch" viewBox="0 0 ${W} ${H}">${g}</svg>` +
    (S.length > 1 || o.leg
      ? legend(
          o.leg || S.map((s, i) => [s.color || PAL[i % PAL.length], s.name]),
        )
      : "")
  );
}
/* grafico a linee con titolo: serie, chiave del titolo, opzioni di lineChart */
const trend = (key, S, o = {}) =>
  `<p class="note"><b>📈 ${tr(key)}</b></p>` +
  lineChart(S, {
    zero: 1,
    leg: S.map((s, i) => [s.color || PAL[i], s.name]),
    ...o,
  });
/* totale progressivo: [[1, a], [2, a+b], …] */
const running = (vals) => {
  let t = 0;
  return vals.map((v, i) => [i + 1, (t += +v)]);
};
function barChart(rows, o = {}) {
  const W = 320,
    L = 64,
    rh = 28,
    H = rows.length * rh + 8,
    m = Math.max(...rows.map((r) => r.value), 1),
    iw = W - L - 52;
  return `<svg class="ch" viewBox="0 0 ${W} ${H}">${rows
    .map((r, i) => {
      const y = i * rh + 4,
        w = Math.max(3, (r.value / m) * iw);
      return `<text x="${L - 6}" y="${y + 15}" text-anchor="end">${esc(String(r.label))}</text><rect class="grow" style="animation-delay:${i * 60}ms" x="${L}" y="${y + 3}" width="${w}" height="18" rx="9" fill="${r.color || PAL[1]}"/><text class="vt" x="${L + w + 6}" y="${y + 16}">${r.value}</text>`;
    })
    .join("")}</svg>`;
}
function colChart(vals, o = {}) {
  const W = 320,
    H = 180,
    l = 38,
    r = 8,
    t = 18,
    b = 26,
    iw = W - l - r,
    ih = H - t - b,
    n = vals.length,
    Y = tk(0, Math.max(...vals, 1)),
    y1 = Y[Y.length - 1],
    sy = (v) => t + ih - (v / y1) * ih,
    bw = iw / n,
    step = Math.ceil(n / 12);
  let g = Y.map(
    (v) =>
      `<line class="gl" x1="${l}" x2="${W - r}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${l - 5}" y="${sy(v) + 3}" text-anchor="end">${fmt(v)}</text>`,
  ).join("");
  vals.forEach((v, i) => {
    const x = l + i * bw + bw * 0.15,
      w = bw * 0.7,
      c = (o.colors && o.colors[i]) || PAL[1];
    g += `<rect class="gcol" style="animation-delay:${i * 40}ms" x="${x}" y="${sy(v)}" width="${w}" height="${Math.max(0, t + ih - sy(v))}" rx="${Math.min(5, w / 3)}" fill="${c}"/>`;
    if (n <= 12)
      g += `<text class="vt" x="${x + w / 2}" y="${sy(v) - 4}" text-anchor="middle">${v}</text>`;
    if (o.labels && i % step == 0)
      g += `<text x="${x + w / 2}" y="${H - 10}" text-anchor="middle">${o.labels[i]}</text>`;
  });
  return `<svg class="ch" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
function donut(parts) {
  const tot = parts.reduce((a, p) => a + p.value, 0) || 1,
    R = 42,
    C = 2 * Math.PI * R;
  let acc = 0;
  const seg = parts
    .map((p) => {
      const len = (p.value / tot) * C,
        s = p.value
          ? `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${p.color}" stroke-width="18" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-acc}" transform="rotate(-90 60 60)"/>`
          : "";
      acc += len;
      return s;
    })
    .join("");
  return (
    `<svg class="ch" viewBox="0 0 120 120" style="max-width:180px"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#ffffff14" stroke-width="18"/>${seg}<text class="vt" x="60" y="66" text-anchor="middle" style="font-size:20px">${parts.reduce((a, p) => a + p.value, 0)}</text></svg>` +
    legend(parts.map((p) => [p.color, `${p.label} · ${p.value}`]))
  );
}
function rangeChart(p, st) {
  const W = 320,
    L = 48,
    R = 8,
    rh = 25,
    H = p.length * rh + 34,
    m = Math.max(...p.flat(), 1),
    iw = W - L - R,
    sx = (v) => L + (v / m) * iw,
    C = { c: "#ffd166", o: "#2a9d8f", "": "#6c8579" };
  let g = tk(0, m, 5)
    .filter((v) => v <= m)
    .map(
      (v) =>
        `<line class="gl" x1="${sx(v)}" x2="${sx(v)}" y1="4" y2="${H - 24}"/><text x="${sx(v)}" y="${H - 7}" text-anchor="middle">${v}</text>`,
    )
    .join("");
  p.forEach(([a, b, c, d], i) => {
    const y = 4 + i * rh,
      k = C[st([a, b, c, d])];
    g += `<text x="8" y="${y + 15}">${i + 1}</text><text x="29" y="${y + 8}" text-anchor="middle">A</text><text x="29" y="${y + 19}" text-anchor="middle">B</text><rect class="grow" x="${sx(a - 1)}" y="${y}" width="${Math.max(1, sx(b) - sx(a - 1))}" height="8" rx="4" fill="${k}"><title>A: ${a}–${b}</title></rect><rect class="grow" x="${sx(c - 1)}" y="${y + 11}" width="${Math.max(1, sx(d) - sx(c - 1))}" height="8" rx="4" fill="${k}" opacity=".6"><title>B: ${c}–${d}</title></rect>`;
  });
  return `<svg class="ch" role="img" aria-label="${tr("rangeChartLabel")}" viewBox="0 0 ${W} ${H}">${g}</svg>${legend(
    [
      ["#ffd166", tr("rangeContained")],
      ["#2a9d8f", tr("rangeOverlap")],
      ["#6c8579", tr("rangeSeparate")],
    ],
  )}<p class="note">${tr("rangePairNote")}</p>`;
}
