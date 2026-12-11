/* <aoc-home>: link alla Home (= albero con tutti i giorni) */
customElements.define(
  "aoc-home",
  class extends HTMLElement {
    connectedCallback() {
      this.className = "bar homebar";
      this.innerHTML = `<button class="back home">${tr("tree")}</button>`;
      this.querySelector(".home").onclick = () => {
        location.hash = "";
        scrollTo(0, 0);
      };
    }
  },
);
