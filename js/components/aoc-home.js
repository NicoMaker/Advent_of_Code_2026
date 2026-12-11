/* <aoc-home>: link alla Home (= albero con tutti i giorni). Con start="1" aggiunge anche "Giorno 1" */
customElements.define(
  "aoc-home",
  class extends HTMLElement {
    connectedCallback() {
      this.className = "bar homebar";
      this.innerHTML = `<button class="back home">${tr("tree")}</button>${this.hasAttribute("start") ? `<button class="back first">${this.hasAttribute("compact") ? "⏮ 1" : tr("start")}</button>` : ""}`;
      this.querySelector(".home").onclick = () => {
        location.hash = "";
        scrollTo(0, 0);
      };
      const f = this.querySelector(".first");
      if (f) f.onclick = () => go(1);
    }
  },
);
