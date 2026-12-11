/* <aoc-locked n="12">: giorno non ancora pronto — "non ancora aperto" con conto alla rovescia, oppure "in sviluppo" con lavori in corso */
customElements.define(
  "aoc-locked",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        { s, at } = dayState(n),
        last = D.length,
        date = at.toLocaleDateString(LANG == "en" ? "en-GB" : "it-IT", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });
      const body =
        s == "dev"
          ? `<div class="santa big">🧑‍🎄</div><h2>${tr("devT")}</h2><p>${tr("devS")}</p><div class="build"></div><div class="gears"><b class="gear">⚙️</b><b class="gear r">⚙️</b><b class="gear">⚙️</b></div>`
          : `<div class="santa big">🎅</div><h2>${tr("waitT")}</h2><p>${tr("waitS", date)}</p><aoc-countdown n="${n}"></aoc-countdown>`;
      this.innerHTML = `<aoc-nav n="${n}"></aoc-nav><div class="card locked-page"><aoc-status n="${n}"></aoc-status><h3 class="dn">${tr("day")} ${n}</h3>${body}
  <aoc-links n="${n}"></aoc-links><div class="bar jump"><button class="btn last">${tr("lastready", last)}</button></div></div><aoc-foot n="${n}"></aoc-foot>`;
      this.querySelector(".last").onclick = () => go(last);
    }
  },
);
