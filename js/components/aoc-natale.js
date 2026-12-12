/* <aoc-natale>: quanti giorni mancano a Natale, contati da OGGI e non dal giorno aperto */
customElements.define(
  "aoc-natale",
  class extends HTMLElement {
    connectedCallback() {
      every(this, () => {
        const now = new Date(),
          oggi = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
          k = Math.round((Date.UTC(YEAR, 11, 25) - oggi) / 864e5),
          it = LANG == "it";
        this.innerHTML =
          k < 0
            ? ""
            : `<p class="note">🎄 ${
                k > 1
                  ? it
                    ? `Mancano ${k} giorni a Natale`
                    : `${k} days until Christmas`
                  : k == 1
                    ? it
                      ? "Manca 1 giorno a Natale"
                      : "1 day until Christmas"
                    : it
                      ? "Oggi è Natale! 🎅"
                      : "It's Christmas! 🎅"
              }</p>`;
      });
    }
  },
);
