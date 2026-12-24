// Weihnachtskleid: Lichterkette, Schnee und Grusskarte, nur vom 1. Dezember bis 6. Jaenner.
// Vorschau ausserhalb der Zeit: ?weihnachten=1, abschalten mit ?weihnachten=0.
(() => {
  const wunsch = new URLSearchParams(location.search).get("weihnachten");
  const d = new Date(), m = d.getMonth(), t = d.getDate();
  const zeit = m === 11 || (m === 0 && t <= 6);
  if (wunsch === "0" || (!zeit && wunsch !== "1")) return;
  document.documentElement.classList.add("xmas");

  document.addEventListener("DOMContentLoaded", () => {
    const logo = document.querySelector(".brand-logo");
    if (logo) logo.textContent = "🎄";

    const kopf = document.querySelector(".site-header");
    if (kopf) {
      const farben = ["#ff5a5f", "#f2c14e", "#5fd08a", "#6fb7ff"];
      const breite = Math.max(screen.width, 1600), abstand = 44;
      let draht = "M0 3", birnen = "";
      for (let x = 0, i = 0; x < breite; x += abstand, i++) {
        draht += ` q${abstand / 2} 14 ${abstand} 0`;
        const f = farben[i % farben.length], cx = x + abstand / 2;
        birnen += `<g class="an"><circle cx="${cx}" cy="17" r="8" fill="${f}" opacity=".22"/><ellipse cx="${cx}" cy="16.5" rx="3.4" ry="4.8" fill="${f}"/></g>`;
      }
      const l = document.createElement("div");
      l.className = "lichter";
      l.setAttribute("aria-hidden", "true");
      l.innerHTML = `<svg width="${breite}" height="26" viewBox="0 0 ${breite} 26" preserveAspectRatio="xMinYMin slice"><path d="${draht}" fill="none" stroke="#4d6b5a" stroke-width="1.6"/>${birnen}</svg>`;
      kopf.appendChild(l);
    }

    const merke = (v) => { try { localStorage.setItem("schnee", v); } catch (e) { /* privat */ } };
    let gemerkt = null;
    try { gemerkt = localStorage.getItem("schnee"); } catch (e) { /* privat */ }
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let an = gemerkt ? gemerkt === "an" : !ruhig;

    const c = document.createElement("canvas");
    c.id = "schnee";
    c.setAttribute("aria-hidden", "true");
    document.body.prepend(c);
    const g = c.getContext("2d");
    let b = 0, h = 0, flocken = [], bild = 0, zuletzt = 0;
    const neu = (oben) => ({ x: Math.random() * b, y: oben ? -6 : Math.random() * h, r: 1 + Math.random() * 2.4, v: 18 + Math.random() * 34, s: Math.random() * 6.3 });
    const masse = () => {
      const p = Math.min(devicePixelRatio || 1, 2);
      b = innerWidth; h = innerHeight;
      c.width = b * p; c.height = h * p;
      g.setTransform(p, 0, 0, p, 0, 0);
      flocken = Array.from({ length: Math.min(110, Math.round(b / 11)) }, () => neu(false));
    };
    const male = (z) => {
      const dt = Math.min((z - zuletzt) / 1000, 0.05);
      zuletzt = z;
      g.clearRect(0, 0, b, h);
      g.fillStyle = "#fff";
      for (const f of flocken) {
        f.y += f.v * dt; f.s += dt; f.x += Math.sin(f.s) * 12 * dt;
        if (f.y > h + 6) Object.assign(f, neu(true));
        g.globalAlpha = 0.25 + f.r * 0.17;
        g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.3); g.fill();
      }
      bild = requestAnimationFrame(male);
    };
    const schalte = () => {
      cancelAnimationFrame(bild);
      if (an && !document.hidden) { zuletzt = performance.now(); bild = requestAnimationFrame(male); }
      else if (!an) g.clearRect(0, 0, b, h);
    };
    masse();
    addEventListener("resize", masse);
    document.addEventListener("visibilitychange", schalte);

    const marke = document.querySelector(".brand");
    if (marke) {
      const k = document.createElement("button");
      k.type = "button";
      k.className = "schnee-knopf";
      const text = () => { k.textContent = an ? "❄️ Schnee aus" : "❄️ Schnee an"; };
      text();
      k.addEventListener("click", () => { an = !an; merke(an ? "an" : "aus"); text(); schalte(); });
      marke.appendChild(k);
    }
    schalte();
  });
})();
