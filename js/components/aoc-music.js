/* <aoc-music>: musica natalizia generata dal browser (Web Audio), senza file audio.
   Melodie tradizionali di pubblico dominio, suonate come carillon/campanelle in ciclo. Parte solo al tocco del ❄/🎵 (regola dei browser). */
window.MUSIC_ON = false;
const CAROLS = {
  "Jingle Bells": {
    bpm: 150,
    n: [
      [64, 1],
      [64, 1],
      [64, 2],
      [64, 1],
      [64, 1],
      [64, 2],
      [64, 1],
      [67, 1],
      [60, 1.5],
      [62, 0.5],
      [64, 4],
      [65, 1],
      [65, 1],
      [65, 1.5],
      [65, 0.5],
      [65, 1],
      [64, 1],
      [64, 1],
      [64, 0.5],
      [64, 0.5],
      [64, 1],
      [62, 1],
      [62, 1],
      [64, 1],
      [62, 2],
      [67, 2],
    ],
  },
  "We Wish You a Merry Christmas": {
    bpm: 160,
    n: [
      [67, 1],
      [72, 1],
      [72, 0.5],
      [74, 0.5],
      [72, 0.5],
      [71, 0.5],
      [69, 1],
      [69, 1],
      [69, 1],
      [74, 1],
      [74, 0.5],
      [76, 0.5],
      [74, 0.5],
      [72, 0.5],
      [71, 1],
      [67, 1],
      [67, 1],
      [76, 1],
      [76, 0.5],
      [77, 0.5],
      [76, 0.5],
      [74, 0.5],
      [72, 1],
      [69, 1],
      [67, 0.5],
      [67, 0.5],
      [69, 1],
      [74, 1],
      [71, 1],
      [72, 3],
    ],
  },
  "Silent Night": {
    bpm: 96,
    n: [
      [67, 1.5],
      [69, 0.5],
      [67, 1],
      [64, 3],
      [67, 1.5],
      [69, 0.5],
      [67, 1],
      [64, 3],
      [74, 2],
      [74, 1],
      [71, 3],
      [72, 2],
      [72, 1],
      [67, 3],
      [69, 2],
      [69, 1],
      [72, 1.5],
      [71, 0.5],
      [69, 1],
      [67, 1.5],
      [69, 0.5],
      [67, 1],
      [64, 3],
      [69, 2],
      [69, 1],
      [72, 1.5],
      [71, 0.5],
      [69, 1],
      [67, 1.5],
      [69, 0.5],
      [67, 1],
      [64, 3],
      [74, 2],
      [74, 1],
      [77, 1.5],
      [74, 0.5],
      [71, 1],
      [72, 3],
      [76, 3],
      [72, 1],
      [67, 1],
      [64, 1],
      [67, 1.5],
      [65, 0.5],
      [62, 1],
      [60, 3],
    ],
  },
  "Deck the Halls": {
    bpm: 140,
    n: [
      [72, 1.5],
      [71, 0.5],
      [69, 1],
      [67, 1],
      [65, 1],
      [67, 1],
      [69, 1],
      [65, 1],
      [67, 0.5],
      [69, 0.5],
      [71, 0.5],
      [67, 0.5],
      [69, 1.5],
      [67, 0.5],
      [65, 1],
      [64, 1],
      [62, 2],
      [67, 0.5],
      [67, 0.5],
      [67, 0.5],
      [67, 0.5],
      [67, 1],
      [69, 1],
      [71, 1.5],
      [69, 0.5],
      [67, 1],
      [65, 1],
      [64, 2],
      [60, 2],
    ],
  },
};
customElements.define(
  "aoc-music",
  class extends HTMLElement {
    connectedCallback() {
      let ctx,
        master,
        timer,
        idx = 0;
      const names = Object.keys(CAROLS);
      const f = (m) => 440 * 2 ** ((m - 69) / 12);
      const bell = (m, t, d) => {
        for (const [mul, vol] of [
          [1, 0.5],
          [2, 0.18],
          [3.01, 0.07],
        ]) {
          const o = ctx.createOscillator(),
            g = ctx.createGain();
          o.type = mul == 1 ? "triangle" : "sine";
          o.frequency.value = f(m) * mul;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
          g.gain.exponentialRampToValueAtTime(
            0.0001,
            t + Math.max(d * 1.6, 0.9),
          );
          o.connect(g).connect(master);
          o.start(t);
          o.stop(t + Math.max(d * 1.6, 0.9) + 0.05);
        }
      };
      const song = () => {
        const s = CAROLS[names[idx]],
          beat = 60 / s.bpm;
        let t = ctx.currentTime + 0.15;
        for (const [m, b] of s.n) {
          bell(m, t, b * beat);
          t += b * beat;
        }
        this.dispatchEvent(new CustomEvent("song", { detail: names[idx] }));
        timer = setTimeout(
          () => {
            idx = (idx + 1) % names.length;
            song();
          },
          (t - ctx.currentTime + 1.2) * 1000,
        );
      };
      const start = () => {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0.22;
        /* eco morbido */
        const dl = ctx.createDelay(),
          fb = ctx.createGain(),
          lp = ctx.createBiquadFilter();
        dl.delayTime.value = 0.27;
        fb.gain.value = 0.38;
        lp.type = "lowpass";
        lp.frequency.value = 2600;
        master.connect(ctx.destination);
        master.connect(dl);
        dl.connect(lp).connect(fb).connect(dl);
        lp.connect(ctx.destination);
        song();
      };
      const stop = () => {
        clearTimeout(timer);
        ctx && ctx.close().catch(() => {});
        ctx = null;
      };
      document.addEventListener("musictoggle", () =>
        MUSIC_ON ? start() : stop(),
      );
      document.addEventListener("visibilitychange", () => {
        if (!ctx) return;
        document.hidden ? ctx.suspend() : ctx.resume();
      });
    }
  },
);
