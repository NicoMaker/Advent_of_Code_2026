/* <aoc-foot n="3">: barra in fondo a ogni pagina — precedente e successivo (la Home è solo nella barra in alto) */
customElements.define(
  "aoc-foot",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n");
      this.innerHTML = `<div class="bar foot"><button class="back prev" ${n == 1 ? "disabled" : ""}>‹</button><span class="foot-n">${n}/25</span><button class="back next" ${n == 25 ? "disabled" : ""}>›</button></div>`;
      this.querySelector(".prev").onclick = () => go(n - 1);
      this.querySelector(".next").onclick = () => go(n + 1);
    }
  },
);
