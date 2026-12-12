/* <aoc-nav n="3">: barra fissa in alto — giorno prima/dopo, stato e striscia con Home + tutti i giorni (la Home c'è solo qui, non in fondo) */
customElements.define(
  "aoc-nav",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n");
      const chip = (i) => {
        const s = dayState(i).s;
        const label = `${tr("day")} ${i} · ${tr({ ready: "lgR", dev: "lgD", wait: "lgW" }[s])}`;
        return `<button class="chip2 ${s} ${i == n ? "cur" : ""}" data-g="${i}" aria-label="${label}" title="${label}">${i}${s == "dev" ? "<sup>🛠</sup>" : ""}</button>`;
      };
      this.innerHTML = `<div class="bar nav"><button class="back prev" title="${tr("prevd")}" ${n == 1 ? "disabled" : ""}>‹</button><span class="note mid">${n}/25<br><aoc-status n="${n}" compact></aoc-status></span><button class="back next" title="${tr("nextd")}" ${n == 25 ? "disabled" : ""}>›</button></div>
 <div class="striprow"><button class="chip2 home" data-home aria-label="${tr("tree")}" title="${tr("tree")}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg></button><div class="strip" role="group" aria-label="${tr("day")} 1–25">${Array.from({ length: 25 }, (_, i) => chip(i + 1)).join("")}</div></div>`;
      const q = (s) => this.querySelector(s);
      q(".prev").onclick = () => go(n - 1);
      q(".next").onclick = () => go(n + 1);
      this.querySelectorAll("[data-g]").forEach(
        (b) => (b.onclick = () => go(+b.dataset.g)),
      );
      q("[data-home]").onclick = () => {
        location.hash = "";
        scrollTo(0, 0);
      };
      const c = q(".cur"),
        st = q(".strip");
      st.scrollLeft = c.offsetLeft - st.clientWidth / 2 + c.offsetWidth / 2;
    }
  },
);
