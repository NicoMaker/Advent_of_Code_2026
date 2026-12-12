/* <aoc-snow>: neve animata a 3 profondità (parallasse). Fiocchi morbidi precalcolati, vento che cambia,
   reazione a scroll e puntatore, pausa a scheda nascosta, rispetto di "movimento ridotto", interruttore ❄ salvato. */
window.SNOW_ON = (() => {
  try {
    return localStorage.getItem("aoc-snow") !== "0";
  } catch (e) {
    return true;
  }
})();
customElements.define(
  "aoc-snow",
  class extends HTMLElement {
    connectedCallback() {
      const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
      /* sprite di un fiocco: pallino sfumato disegnato una volta sola */
      const spr = document.createElement("canvas");
      spr.width = spr.height = 64;
      const sx = spr.getContext("2d");
      const g = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "#fff");
      g.addColorStop(0.35, "#ffffffcc");
      g.addColorStop(1, "#fff0");
      sx.fillStyle = g;
      sx.fillRect(0, 0, 64, 64);
      /* due tele: dietro alle schede (fiocchi piccoli) e davanti (pochi fiocchi grandi, sfocati e trasparenti) */
      const layer = (cls, specs) => {
        const cv = document.createElement("canvas");
        cv.className = "snow " + cls;
        cv.setAttribute("aria-hidden", "true");
        this.append(cv);
        return { cv, cx: cv.getContext("2d"), specs, F: [] };
      };
      const L = [
        layer("snow-back", [
          { n: 70, r: [1.5, 3], v: [0.3, 0.7], a: 0.5, k: 0.4 },
          { n: 40, r: [3, 5], v: [0.7, 1.2], a: 0.7, k: 0.8 },
        ]),
        layer("snow-front", [
          { n: 9, r: [9, 17], v: [1.6, 2.6], a: 0.22, k: 1.6 },
        ]),
      ];
      let W,
        H,
        D,
        wind = 0,
        target = 0,
        last = 0,
        raf = 0;
      const rnd = (a, b) => a + Math.random() * (b - a);
      const resize = () => {
        D = Math.min(devicePixelRatio || 1, 2);
        W = innerWidth;
        H = innerHeight;
        for (const l of L) {
          l.cv.width = W * D;
          l.cv.height = H * D;
          l.cx.setTransform(D, 0, 0, D, 0, 0);
          l.F = l.specs.flatMap((s) =>
            Array.from({ length: reduce ? Math.ceil(s.n / 3) : s.n }, () => ({
              x: rnd(0, W),
              y: rnd(0, H),
              r: rnd(...s.r),
              v: rnd(...s.v),
              a: s.a * rnd(0.6, 1),
              k: s.k,
              p: rnd(0, 7),
            })),
          );
        }
        if (reduce || !SNOW_ON) draw(0);
      };
      const draw = (dt) => {
        for (const l of L) {
          l.cx.clearRect(0, 0, W, H);
          if (!SNOW_ON) continue;
          for (const f of l.F) {
            f.p += dt * 0.0012 * f.v;
            f.y += f.v * dt * 0.06;
            f.x += (Math.sin(f.p) * 0.35 + wind * f.k) * dt * 0.06;
            if (f.y - f.r > H) {
              f.y = -f.r;
              f.x = rnd(0, W);
            }
            if (f.x < -f.r * 2) f.x = W + f.r;
            if (f.x > W + f.r * 2) f.x = -f.r;
            l.cx.globalAlpha = f.a;
            l.cx.drawImage(spr, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
          }
        }
      };
      const tick = (t) => {
        const dt = Math.min(t - last, 50);
        last = t;
        /* vento: brezza lenta + raffica ogni tanto + spinta dello scroll */
        target =
          Math.sin(t / 5200) * 0.35 +
          Math.max(0, Math.sin(t / 13000)) * 0.5 +
          (this._px || 0);
        wind += (target - wind) * 0.02;
        draw(dt);
        raf = requestAnimationFrame(tick);
      };
      const start = () => {
        cancelAnimationFrame(raf);
        if (SNOW_ON && !reduce && !document.hidden) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        } else draw(0);
      };
      addEventListener("resize", resize);
      document.addEventListener("visibilitychange", start);
      document.addEventListener("snowtoggle", start);
      /* il puntatore (o il dito) soffia i fiocchi dal lato opposto */
      addEventListener(
        "pointermove",
        (e) => (this._px = (e.clientX / W - 0.5) * 0.5),
        { passive: true },
      );
      resize();
      start();
    }
  },
);
