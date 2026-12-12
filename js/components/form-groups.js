/* Modulo a gruppi (giorno 1: una renna con tanti carichi) */
function drawGroups(box, change) {
  const F = this.F;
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
      inp.onkeydown = (e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        ai.click();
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
      const l = box.querySelectorAll(".grp")[gi].querySelectorAll("input");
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
