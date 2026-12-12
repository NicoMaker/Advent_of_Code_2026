/* Campi del modulo: mk (crea elemento), field (testo/numero/select), brField (parentesi) */
const mk = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
};

function brField(c, val, set) {
  const w = mk("div", "fld brf");
  w.append(mk("small", "", fx(c.l)));
  let v = val || "";
  const tiles = mk("div", "tiles"),
    pal = mk("div", "brs"),
    show = () => {
      tiles.replaceChildren();
      [...v].forEach((ch, k) => {
        const t = mk(
          "button",
          "tile " + ("([{".includes(ch) ? "op" : "cl"),
          ch,
        );
        t.type = "button";
        t.title = tr("remove");
        t.onclick = () => {
          v = v.slice(0, k) + v.slice(k + 1);
          show();
          set(v);
        };
        tiles.append(t);
      });
      if (!v) tiles.append(mk("span", "note", "…"));
    };
  [..."()[]{}"].forEach((ch) => {
    const x = mk("button", "bb", ch);
    x.type = "button";
    x.onclick = () => {
      v += ch;
      show();
      set(v);
    };
    pal.append(x);
  });
  const u = mk("button", "bb", "⌫");
  u.type = "button";
  u.onclick = () => {
    v = v.slice(0, -1);
    show();
    set(v);
  };
  pal.append(u);
  show();
  w.append(tiles, pal);
  return w;
}

function field(c, val, set) {
  if (c.t == "br") return brField(c, val, set);
  const w = mk("label", "fld");
  w.append(mk("small", "", fx(c.l)));
  let i;
  if (c.t == "sel") {
    i = mk("select");
    c.o.forEach(([v, t]) => {
      const o = mk("option", "", fx(t));
      o.value = v;
      i.append(o);
    });
    i.value = val;
  } else {
    i = mk("input");
    i.type = c.t == "num" ? "number" : "text";
    if (c.t == "num") i.inputMode = "numeric";
    i.placeholder = fx(c.ph || "");
    i.value = val ?? "";
  }
  i.oninput = () => set(i.value);
  w.append(i);
  return w;
}
