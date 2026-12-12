/* <aoc-ui>: barra di avanzamento della pagina e riflesso di luce che segue il puntatore sulle schede */
customElements.define(
  "aoc-ui",
  class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = '<i class="prog"></i>';
      const p = this.firstChild;
      const upd = () => {
        const h = document.documentElement.scrollHeight - innerHeight;
        p.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      };
      addEventListener("scroll", upd, { passive: true });
      addEventListener("resize", upd);
      /* parallasse leggero dell'albero sul puntatore */
      document.addEventListener("pointermove", (e) => {
        const t = document.querySelector(".xtree");
        if (!t || matchMedia("(hover:none)").matches) return;
        const x = (e.clientX / innerWidth - 0.5) * 2,
          y = (e.clientY / innerHeight - 0.5) * 2;
        t.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 3}deg)`;
      });
      document.addEventListener("pointermove", (e) => {
        const c = e.target.closest && e.target.closest(".card, .res div");
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      });
    }
  },
);
