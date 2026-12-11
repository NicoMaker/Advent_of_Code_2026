/* <aoc-nav n="3">: barra fissa in alto — giorno prima/dopo, Home, Giorno 1, stato e striscia di tutti i giorni con il loro stato */
customElements.define(
  "aoc-nav",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n");
      const chip = (i) => {
        const s = dayState(i).s;
        return `<button class="chip2 ${s} ${i == n ? "cur" : ""}" data-g="${i}" title="${tr("day")} ${i} · ${tr({ ready: "lgR", dev: "lgD", wait: "lgW" }[s])}">${i}${s == "dev" ? "<sup>🛠</sup>" : ""}</button>`;
      };
      this.innerHTML = `<div class="bar nav"><button class="back prev" title="${tr("prevd")}" ${n == 1 ? "disabled" : ""}>‹</button><aoc-home start compact></aoc-home><span class="note mid">${n}/25<br><aoc-status n="${n}" compact></aoc-status></span><button class="back next" title="${tr("nextd")}" ${n == 25 ? "disabled" : ""}>›</button></div>
 <div class="strip">${Array.from({ length: 25 }, (_, i) => chip(i + 1)).join("")}</div>`;
      const q = (s) => this.querySelector(s);
      q(".prev").onclick = () => go(n - 1);
      q(".next").onclick = () => go(n + 1);
      this.querySelectorAll("[data-g]").forEach(
        (b) => (b.onclick = () => go(+b.dataset.g)),
      );
      const c = q(".cur"),
        st = q(".strip");
      st.scrollLeft = c.offsetLeft - st.clientWidth / 2 + c.offsetWidth / 2;
    }
  },
);
