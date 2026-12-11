/* <aoc-links n="5"> link al testo originale del giorno su adventofcode.com · <aoc-links home> link al sito */
const AOC = "https://adventofcode.com/";
customElements.define(
  "aoc-links",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        a = (u, t) =>
          `<a class="ext" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
      this.innerHTML = `<div class="links">${this.hasAttribute("home") ? a(AOC, "🌐 " + AOC) : a(AOC + YEAR + "/day/" + n, "📜 " + AOC + YEAR + "/day/" + n)}</div>`;
    }
  },
);
