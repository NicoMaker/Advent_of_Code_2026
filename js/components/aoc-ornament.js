/* <aoc-ornament n="7">: una pallina dell’albero = un giorno (cliccabile). Stato: pronto / in sviluppo 🛠 / chiuso; il prossimo a sbloccarsi pulsa */
customElements.define(
  "aoc-ornament",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        s = dayState(n).s,
        nx = n == D.length + 1 && s != "wait"; // una casella chiusa resta sfumata come le altre
      this.innerHTML = `<button class="day b${n % 3} ${s}${s != "ready" ? " locked" : ""}${nx ? " next" : ""}" title="${tr("day")} ${n} · ${tr({ ready: "lgR", dev: "lgD", wait: "lgW" }[s])}">${n}${s == "dev" ? "<sup>🛠</sup>" : ""}</button>`;
      this.firstChild.onclick = () => go(n);
    }
  },
);
