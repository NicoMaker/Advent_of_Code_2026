/* <aoc-form>: modulo guidato per inserire i dati del giorno (senza conoscere formati) */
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
customElements.define(
  "aoc-form",
  class extends HTMLElement {
    init(n, text, onText) {
      this.F = FORMS[n];
      this.on = onText;
      this.st = this.F.grid
        ? lines(text).length
          ? lines(text)
          : this.F.def.slice()
        : this.F.from(text);
      this.draw();
    }
    out() {
      this.on(this.F.grid ? this.st.join("\n") : this.F.to(this.st));
    }
    draw() {
      const F = this.F,
        box = this;
      box.replaceChildren();
      const change = () => {
        this.draw();
        this.out();
      };
      if (F.grid) {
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
        this.st.forEach((r, y) =>
          [...r].forEach((c, x) => {
            const inp = mk(
              "input",
              "gc" + (F.vals.length == 2 && c == "#" ? " on" : ""),
            );
            inp.type = "text";
            inp.maxLength = 1;
            inp.value = F.show[c] ?? c;
            inp.inputMode = F.vals.length > 2 ? "numeric" : "text"; // numeric per 0-9

            // Al clic, ruota il valore (se non è già in focus)
            inp.onclick = () => {
              if (document.activeElement === inp) return; // se sto scrivendo, non girare
              const cur = this.st[y][x];
              const nv = F.vals[(F.vals.indexOf(cur) + 1) % F.vals.length];
              this.st[y] =
                this.st[y].slice(0, x) + nv + this.st[y].slice(x + 1);
              inp.value = F.show[nv] ?? nv;
              inp.classList.toggle("on", F.vals.length == 2 && nv == "#");
              this.out();
            };

            // Mentre scrivi, aggiorna il valore
            inp.oninput = () => {
              let v = inp.value.slice(-1);
              if (F.vals.includes(v)) {
                this.st[y] =
                  this.st[y].slice(0, x) + v + this.st[y].slice(x + 1);
                inp.value = F.show[v] ?? v;
                inp.classList.toggle("on", F.vals.length == 2 && v == "#");
                this.out();
              } else {
                inp.value = F.show[this.st[y][x]] ?? this.st[y][x];
              }
            };

            // Seleziona tutto quando entri in focus per sovrascrivere
            inp.onfocus = () => inp.select();

            g.append(inp);
          }),
        );
        box.append(g);
        return;
      }
      if (F.groups) {
        this.st.groups.forEach((g, gi) => {
          const card = mk("div", "frow grp"),
            top = mk("div", "gtop");
          top.append(mk("span", "tag", F.tag(gi)));
          const rm = mk("button", "x", "✕");
          rm.title = tr("remove");
          rm.onclick = () => {
            this.st.groups.splice(gi, 1);
            change();
          };
          top.append(rm);
          card.append(top);
          const items = mk("div", "items");
          g.forEach((v, vi) => {
            const it = mk("div", "item"),
              inp = mk("input");
            inp.type = "number";
            inp.inputMode = "numeric";
            inp.placeholder = "1000";
            inp.value = v;
            inp.setAttribute("aria-label", fx(F.item) + " " + (vi + 1));
            inp.oninput = () => {
              g[vi] = inp.value;
              this.out();
            };
            const x = mk("button", "x sm", "✕");
            x.title = tr("remove");
            x.onclick = () => {
              g.splice(vi, 1);
              change();
            };
            it.append(inp, x);
            items.append(it);
          });
          card.append(items);
          const ai = mk("button", "back additem", fx(F.addItem));
          ai.onclick = () => {
            g.push("");
            change();
            const l = box
              .querySelectorAll(".grp")
              [gi].querySelectorAll("input");
            l[l.length - 1].focus();
          };
          card.append(ai);
          box.append(card);
        });
        const a = mk("button", "btn add", fx(F.add));
        a.onclick = () => {
          this.st.groups.push([""]);
          change();
        };
        box.append(a);
        return;
      }
      if (F.head)
        box.append(
          field({ t: "num", l: F.head.l }, this.st.head, (v) => {
            this.st.head = v;
            this.out();
          }),
        );
      this.st.rows.forEach((r, ri) => {
        const row = mk("div", "frow");
        if (F.tag) row.append(mk("span", "tag", F.tag(ri)));
        F.cols.forEach((c, ci) =>
          row.append(
            field(c, r[ci], (v) => {
              r[ci] = v;
              this.out();
            }),
          ),
        );
        const x = mk("button", "x", "✕");
        x.title = tr("remove");
        x.onclick = () => {
          this.st.rows.splice(ri, 1);
          change();
        };
        row.append(x);
        box.append(row);
      });
      const a = mk("button", "btn add", fx(F.add));
      a.onclick = () => {
        this.st.rows.push(F.cols.map((c) => c.d ?? ""));
        change();
      };
      box.append(a);
    }
  },
);
