/* <aoc-bg>: Babbo Natale sullo sfondo di tutte le pagine */
customElements.define(
  "aoc-bg",
  class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = '<div class="bgsanta" aria-hidden="true">🎅</div>';
    }
  },
);
