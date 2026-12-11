/* <aoc-day n="3">: pagina di un giorno — 1 dati, 2 risultato, 3 disegno */
customElements.define(
  "aoc-day",
  class extends HTMLElement {
    connectedCallback() {
      const n = (this.n = +this.getAttribute("n")),
        q = D[n - 1],
        x = LANG == "en" ? DAYEN[n] : q,
        text = DAYTEXT[n] ?? q.ex;
      this.innerHTML = `<aoc-nav n="${n}"></aoc-nav>
  <div class="card"><aoc-status n="${n}"></aoc-status><h2>🎁 ${tr("day")} ${n}: ${x.t}</h2><p>${x.d}</p><p class="note">${tr("orig")}</p><aoc-links n="${n}"></aoc-links></div>
  <div class="card"><b class="step">1️⃣ ${tr("yourdata")}</b><p class="hint">👉 ${dh(n, 0)}</p><aoc-form></aoc-form>
   <div class="bar" style="margin-top:12px"><button class="back ex">${tr("reload")}</button></div>
   <details style="margin-top:10px"><summary class="note">${tr("adv")}</summary><textarea spellcheck="false"></textarea><button class="btn go" style="margin-top:8px">${tr("apply")}</button></details></div>
  <b class="step">2️⃣ ${tr("result")}</b>
  <div class="res"><div><span>⭐ ${tr("p1")}</span><b class="p1"></b><em>${dh(n, 1)}</em></div><div><span>⭐⭐ ${tr("p2")}</span><b class="p2"></b><em>${dh(n, 2)}</em></div></div>
  <div class="card"><b class="step">3️⃣ ${tr("draw")}</b><div class="viz"></div></div>
  <aoc-foot n="${n}"></aoc-foot>`;
      const $ = (s) => this.querySelector(s),
        ta = $("textarea"),
        form = $("aoc-form");
      const load = (t) => {
        ta.value = DAYTEXT[n] = t;
        form.init(n, t, (v) => {
          ta.value = DAYTEXT[n] = v;
          this.run();
        });
        this.run();
      };
      $(".ex").onclick = () => load(q.ex);
      $(".go").onclick = () => load(ta.value);
      load(text);
    }
    run() {
      const q = D[this.n - 1],
        s = this.querySelector("textarea").value,
        $ = (x) => this.querySelector(x);
      try {
        const [a, b] = q.f(s);
        pop($(".p1"), a);
        pop($(".p2"), b);
        {
          const v = $(".viz");
          if (!v._d) {
            v._d = 1;
            v.classList.add("in");
            setTimeout(() => v.classList.remove("in"), 900);
          }
        }
        $(".viz").innerHTML = q
          .v(s)
          .replace(/§(\w+)(?:\|([^§]*))?§/g, (m, k, v) => tr(k, v));
      } catch (e) {
        $(".p1").textContent = $(".p2").textContent = "⚠";
        $(".viz").textContent = tr("bad");
      }
    }
  },
);
