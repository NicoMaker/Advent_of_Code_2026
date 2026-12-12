/* <aoc-form>: modulo guidato per inserire i dati del giorno (senza conoscere formati) */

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
      /* tieni allineato il campo di scrittura diretta (se non lo stai usando) */
      const t = this.querySelector(".gtext");
      if (t && t !== document.activeElement) t.value = this.st.join("\n");
    }
    cells() {
      return gridCells.call(this);
    }
    draw() {
      const F = this.F,
        box = this;
      box.replaceChildren();
      const change = () => {
        this.draw();
        this.out();
      };
      if (F.grid) return drawGrid.call(this, box, change);
      if (F.groups) return drawGroups.call(this, box, change);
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
        [...box.querySelectorAll(".frow")]
          .pop()
          ?.querySelector("input,select")
          ?.focus();
      };
      box.append(a);
      /* Invio: va alla riga dopo; sull'ultima ne aggiunge una nuova */
      box.onkeydown = (e) => {
        const row = e.target.closest?.(".frow");
        if (e.key !== "Enter" || e.target.tagName !== "INPUT" || !row) return;
        e.preventDefault();
        const rows = [...box.querySelectorAll(".frow")],
          i = rows.indexOf(row),
          col = [...row.querySelectorAll("input,select")].indexOf(e.target);
        if (i === rows.length - 1) a.click();
        else rows[i + 1].querySelectorAll("input,select")[col]?.focus();
      };
    }
  },
);
