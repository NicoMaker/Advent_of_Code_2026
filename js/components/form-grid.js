/* Modulo a griglia (giorni 5 e 9): caselle scrivibili + campo di testo. Chiamate con .call(aoc-form) */
function gridCells() {
  const F = this.F,
    out = [],
    set = (x, y, v) =>
      (this.st[y] = this.st[y].slice(0, x) + v + this.st[y].slice(x + 1));
  const at = (x, y) => this.querySelector(`.gc[data-x="${x}"][data-y="${y}"]`);
  this.st.forEach((r, y) =>
    [...r].forEach((c, x) => {
      const on = (v) => F.vals.length == 2 && v == "#";
      const inp = mk("input", "gc" + (on(c) ? " on" : ""));
      inp.type = "text";
      inp.maxLength = 2;
      inp.autocomplete = "off";
      inp.value = F.show[c] ?? c;
      if (F.vals.length > 2) inp.style.setProperty("--v", c); // colore in base all’altezza
      inp.dataset.x = x;
      inp.dataset.y = y;
      inp.inputMode = F.vals.length > 2 ? "numeric" : "text";
      inp.setAttribute("aria-label", tr("gcell", y + 1, x + 1));
      const put = (v) => {
        set(x, y, v);
        inp.value = F.show[v] ?? v;
        if (F.vals.length > 2) inp.style.setProperty("--v", v);
        inp.classList.toggle("on", on(v));
        this.out();
      };
      /* tocco/clic su una casella non attiva: passa al valore successivo */
      inp.onpointerdown = () => (inp._was = document.activeElement === inp);
      inp.onclick = () => {
        if (inp._was) return;
        put(F.vals[(F.vals.indexOf(this.st[y][x]) + 1) % F.vals.length]);
        inp.select();
      };
      /* scrivi un valore valido: lo imposta e va alla casella dopo */
      inp.oninput = () => {
        const v = [...inp.value].reverse().find((k) => F.vals.includes(k));
        if (v === undefined)
          return (inp.value = F.show[this.st[y][x]] ?? this.st[y][x]);
        put(v);
        const nx = at(x + 1, y) || at(0, y + 1);
        if (nx) nx.focus();
        else inp.select();
      };
      inp.onkeydown = (e) => {
        const d = {
          ArrowRight: [1, 0],
          ArrowLeft: [-1, 0],
          ArrowDown: [0, 1],
          ArrowUp: [0, -1],
        }[e.key];
        if (d) {
          e.preventDefault();
          at(x + d[0], y + d[1])?.focus();
        } else if (e.key == "Backspace" || e.key == "Delete") {
          e.preventDefault();
          put(F.vals[0]);
          if (e.key == "Backspace") (at(x - 1, y) || at(0, y - 1))?.focus();
        }
      };
      /* incolla una mappa intera partendo da questa casella */
      inp.onpaste = (e) => {
        const t = (e.clipboardData || window.clipboardData).getData("text");
        if (!/[\r\n]/.test(t) && t.length < 2) return;
        e.preventDefault();
        t.split(/\r?\n/).forEach((row, j) =>
          [...row]
            .filter((k) => F.vals.includes(k))
            .forEach((k, i) => {
              if (this.st[y + j] !== undefined && x + i < this.st[y + j].length)
                set(x + i, y + j, k);
            }),
        );
        this.out();
        this.draw();
      };
      inp.onfocus = () => inp.select();
      out.push(inp);
    }),
  );
  return out;
}

function drawGrid(box, change) {
  const F = this.F;
  const W = this.st[0].length,
    H = this.st.length;
  box.append(mk("p", "note", fx(F.hint)));
  const ctl = mk("div", "gctl");
  [
    ["+ riga", () => this.st.push(F.vals[0].repeat(W))],
    ["− riga", () => H > 1 && this.st.pop()],
    ["+ colonna", () => (this.st = this.st.map((r) => r + F.vals[0]))],
    [
      "− colonna",
      () => W > 1 && (this.st = this.st.map((r) => r.slice(0, -1))),
    ],
  ].forEach(([t, f]) => {
    const b = mk("button", "back", fx(t));
    b.onclick = () => {
      f();
      change();
    };
    ctl.append(b);
  });
  box.append(ctl);
  const g = mk("div", "ggrid");
  g.style.gridTemplateColumns = `repeat(${W},minmax(0,1fr))`;
  g.replaceChildren(...this.cells());
  box.append(g);
  /* scrittura diretta: una riga per riga della mappa, si sincronizza con la griglia */
  const wr = mk("label", "fld gwrite");
  wr.append(
    mk(
      "small",
      "",
      fx(F.write || "✍️ Oppure scrivi / incolla la mappa (una riga per riga)"),
    ),
  );
  const ta = mk("textarea", "gtext");
  ta.rows = Math.min(10, H + 1);
  ta.spellcheck = false;
  ta.inputMode = F.vals.length > 2 ? "numeric" : "text";
  ta.value = this.st.join("\n");
  ta.placeholder = F.vals.length > 2 ? "2199943210\n3987894921" : "..#.\n#...";
  const msg = mk("small", "gmsg", "");
  ta.oninput = () => {
    const ok = new Set(F.vals);
    const rows = ta.value
      .split(/\r?\n/)
      .map((r) => [...r].filter((c) => ok.has(c)).join(""))
      .filter(Boolean);
    if (!rows.length) return (msg.textContent = tr("gnone"));
    const w = Math.max(...rows.map((r) => r.length));
    this.st = rows.map((r) => r.padEnd(w, F.vals[0]));
    msg.textContent = `✓ ${w} × ${rows.length}`;
    this.out();
    g.replaceChildren(...this.cells());
    g.style.gridTemplateColumns = `repeat(${w},minmax(0,1fr))`;
  };
  wr.append(ta, msg);
  box.append(wr);
  return;
}
