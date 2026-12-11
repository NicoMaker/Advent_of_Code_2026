/* <aoc-lang>: selettore Italiano / English */
customElements.define(
  "aoc-lang",
  class extends HTMLElement {
    connectedCallback() {
      const r = () => {
        this.innerHTML = `<div class="lang">${["it", "en"].map((l) => `<button class="${LANG == l ? "on" : ""}" data-l="${l}">${l.toUpperCase()}</button>`).join("")}</div>`;
        this.querySelectorAll("[data-l]").forEach(
          (b) => (b.onclick = () => setLang(b.dataset.l)),
        );
      };
      r();
      document.addEventListener("langchange", r);
    }
  },
);
