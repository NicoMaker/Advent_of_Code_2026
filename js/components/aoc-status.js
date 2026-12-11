/* <aoc-status n="12" [compact]>: etichetta di stato — ✅ Pronto · 🛠 In sviluppo · ⏳ Apre tra 10h 3m (conto alla rovescia live) */
customElements.define(
  "aoc-status",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        { s, at } = dayState(n),
        c = this.hasAttribute("compact");
      const ico = { ready: "✅", dev: '<b class="gear">⚙️</b>', wait: "⏳" }[s];
      this.innerHTML = `<span class="stt ${s}">${ico} <span class="tx"></span></span>`;
      const tx = this.querySelector(".tx");
      every(this, () => {
        if (s == "ready") tx.textContent = tr("ready");
        else if (s == "dev") tx.textContent = tr("devb");
        else {
          const [d, h, m, x] = cd(at);
          if (+at <= Date.now())
            return document.dispatchEvent(new Event("langchange"));
          tx.textContent = c
            ? `${d ? d + "g " : ""}${p2(h)}:${p2(m)}:${p2(x)}`
            : `${tr("opens")} ${d ? d + "g " : ""}${h}h ${m}m ${x}s`;
        }
      });
    }
  },
);
/* <aoc-countdown n="12">: grandi riquadri giorni · ore · min · sec che scorrono */
customElements.define(
  "aoc-countdown",
  class extends HTMLElement {
    connectedCallback() {
      const at = dayState(+this.getAttribute("n")).at,
        u = ["cdd", "cdh", "cdm", "cds"];
      this.innerHTML = `<div class="cdw">${u.map((k) => `<div class="cdb"><b>00</b><small>${tr(k)}</small></div>`).join("")}</div>`;
      const bs = [...this.querySelectorAll("b")];
      every(this, () => {
        if (+at <= Date.now())
          return document.dispatchEvent(new Event("langchange"));
        cd(at).forEach((v, i) => {
          const t = p2(v);
          if (bs[i].textContent != t) {
            bs[i].textContent = t;
            bs[i].classList.remove("tick");
            void bs[i].offsetWidth;
            bs[i].classList.add("tick");
          }
        });
      });
    }
  },
);
