/* <aoc-lang>: selettore Italiano / English con bandiere SVG (le emoji bandiera non si vedono su Windows) */
const FLAGS = {
  it: '<svg class="flag" viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce2b37"/></svg>',
  en: '<svg class="flag" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="7"/></svg>',
};
customElements.define(
  "aoc-lang",
  class extends HTMLElement {
    connectedCallback() {
      const r = () => {
        this.innerHTML = `<div class="lang">${["it", "en"].map((l) => `<button class="${LANG == l ? "on" : ""}" data-l="${l}" aria-label="${l == "it" ? "Italiano" : "English"}">${FLAGS[l]}<span>${l.toUpperCase()}</span></button>`).join("")}<button class="musicbtn ${MUSIC_ON ? "on" : ""}" aria-pressed="${MUSIC_ON}" aria-label="Musica / Music" title="Musica natalizia / Christmas music">${MUSIC_ON ? "🔊" : "🎵"}</button><button class="snowbtn ${SNOW_ON ? "on" : ""}" aria-pressed="${SNOW_ON}" aria-label="Neve / Snow" title="Neve / Snow">❄</button></div>`;
        this.querySelector(".musicbtn").onclick = () => {
          MUSIC_ON = !MUSIC_ON;
          document.dispatchEvent(new Event("musictoggle"));
          r();
        };
        this.querySelector(".snowbtn").onclick = () => {
          SNOW_ON = !SNOW_ON;
          try {
            localStorage.setItem("aoc-snow", SNOW_ON ? "1" : "0");
          } catch (e) {}
          document.dispatchEvent(new Event("snowtoggle"));
          r();
        };
        this.querySelectorAll("[data-l]").forEach(
          (b) => (b.onclick = () => setLang(b.dataset.l)),
        );
      };
      r();
      document.addEventListener("langchange", r);
    }
  },
);
