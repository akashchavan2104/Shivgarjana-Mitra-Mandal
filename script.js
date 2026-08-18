(() => {
  "use strict";

  const dv = (n) => String(n).replace(/[0-9]/g, (d) => "०१२३४५६७८९"[+d]);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const seed = (s, w, h) => `https://picsum.photos/seed/${s}/${w}/${h}`;

  // ---- content (mirrors the design's data model) ----
  const navLinks = [
    { label: "मुख्यपृष्ठ", href: "#home" }, { label: "आमच्याविषयी", href: "#aamchya" }, { label: "उत्सव", href: "#utsav" },
    { label: "क्षणचित्रे", href: "#kshan" }, { label: "उपक्रम", href: "#upakram" }, { label: "कार्यकारिणी", href: "#karyakarini" }, { label: "संपर्क", href: "#sampark" }
  ];
  const stats = [
    { n: "२०१५", l: "स्थापना" }, { n: "११", l: "उत्सवाची वर्षे" }, { n: "20+", l: "कार्यकर्ते" }, { n: "10+", l: "सामाजिक उपक्रम" }
  ];
  const stops = [
    { t: "आगमन सोहळा व ढोल-ताशा मिरवणूक", time: "दिवस १ · सकाळी १०:००", d: "[मिरवणुकीचा मार्ग व तपशील येथे]" },
    { t: "प्राणप्रतिष्ठापना", time: "दिवस १ · दुपारी १२:३०", d: "[पूजाविधी व पुरोहितांचा तपशील येथे]" },
    { t: "दैनंदिन महाआरती", time: "दररोज · सायंकाळी ७:३०", d: "[आरतीच्या वेळापत्रकाचा तपशील येथे]" },
    { t: "अथर्वशीर्ष सामूहिक पठण", time: "दिवस ५ · सकाळी ८:००", d: "[सहभागाची नोंदणी व तपशील येथे]" },
    { t: "सांस्कृतिक कार्यक्रम", time: "दिवस ७–९ · रात्री ८:००", d: "[कार्यक्रमांची यादी येथे]" },
    { t: "महाप्रसाद", time: "दिवस १० · दुपारी १:००", d: "[प्रसाद वितरणाचा तपशील येथे]" },
    { t: "विसर्जन मिरवणूक", time: "अनंत चतुर्दशी · दुपारी ३:००", d: "[विसर्जन मार्ग व वेळेचा तपशील येथे]" }
  ];
  const idolDims = {
    2015: [1080, 1346], 2016: [720, 1280], 2017: [930, 1280], 2018: [829, 1280],
    2019: [1125, 1500], 2020: [864, 1152], 2021: [1125, 1500], 2022: [1125, 1500],
    2023: [982, 1500], 2024: [720, 1280], 2025: [960, 1280], 2026: [1378, 1599]
  };
  const idols = [];
  for (let y = 2015; y <= 2026; y++) {
    const dims = idolDims[y] || [900, 1200];
    const [w, h] = dims;
    idols.push({
      src: `assets/Year%20${y}.jpeg`, w, h,
      alt: "सन " + dv(y) + " ची श्रींची मूर्ती",
      fallback: seed("sgm-idol-" + y, w, h)
    });
  }
  const galleryDir = "assets/" + encodeURIComponent("क्षणचित्रे") + "/";
  const galleryPhotos = [
    { file: "IMG1.jpeg", w: 1280, h: 960, alt: "पर्यावरणपूरक मूर्ती विसर्जन प्रसंगी कार्यकर्ते" },
    { file: "IMG2.jpeg", w: 1024, h: 768, alt: "मंडळ कार्यकारिणी व मान्यवर एकत्र" },
    { file: "IMG3.jpeg", w: 1600, h: 901, alt: "मंडळ कार्यकर्त्यांचे समूह छायाचित्र" },
    { file: "IMG4.jpeg", w: 1200, h: 1600, alt: "श्रींच्या मूर्तीसमोर सत्कार सोहळा" },
    { file: "IMG5.jpeg", w: 1045, h: 1600, alt: "भाविकांचे श्रींना दर्शन" },
    { file: "IMG6.jpeg", w: 901, h: 1600, alt: "श्रींची आरती" },
    { file: "IMG7.jpeg", w: 1600, h: 1200, alt: "मिरवणूक सोहळ्यातील कार्यकर्ते" },
    { file: "IMG8.jpeg", w: 1152, h: 864, alt: "श्रींची मूर्ती घेऊन कार्यकर्ते" }
  ];
  const gallery = galleryPhotos.map((p) => ({ src: galleryDir + p.file, w: p.w, h: p.h, alt: p.alt }));
  const seva = [
    { t: "रक्तदान शिबिर", d: "[शिबिराचा तपशील येथे]", d1: "M12 3 C12 3 5.5 11 5.5 15 a6.5 6.5 0 0 0 13 0 C18.5 11 12 3 12 3 Z", d2: "M9 15 a3 3 0 0 0 3 3" },
    { t: "वृक्षारोपण", d: "[उपक्रमाचा तपशील येथे]", d1: "M12 4 a5.5 5.5 0 0 1 0 11 a5.5 5.5 0 0 1 0 -11 Z", d2: "M12 15 v6 M8 21 h8" },
    { t: "मोफत आरोग्य तपासणी शिबिर", d: "[शिबिराचा तपशील येथे]", d1: "M9 4 h6 v5 h5 v6 h-5 v5 h-6 v-5 H4 V9 h5 Z", d2: "" },
    { t: "शालेय साहित्य वाटप", d: "[उपक्रमाचा तपशील येथे]", d1: "M12 6 C9.5 4.4 5.8 4.4 4 5.4 V18.6 c1.8 -1 5.5 -1 8 0.8 c2.5 -1.8 6.2 -1.8 8 -0.8 V5.4 c-1.8 -1 -5.5 -1 -8 0.6 Z", d2: "M12 6 V19.2" },
    { t: "निर्माल्य संकलन व पर्यावरणपूरक विसर्जन", d: "[उपक्रमाचा तपशील येथे]", d1: "M20 4 C10.5 4 4.5 10 4.5 19.5 c9.5 0 15.5 -6 15.5 -15.5 Z", d2: "M4.5 19.5 C10 13.5 14.5 9.5 20 4" }
  ];
  const roles = ["अध्यक्ष", "उपाध्यक्ष", "सचिव", "खजिनदार", "कार्यक्रम प्रमुख"];
  const committee = roles.map((role, i) => ({ role, src: seed("sgm-m" + (i + 1), 600, 600), alt: role + " — नाव येथे" }));

  const festivalDate = "2026-09-14";
  const toranaSway = true;

  // ---- render dynamic sections ----
  function render() {
    document.getElementById("sgm-navlinks").innerHTML = navLinks.map(l =>
      `<a class="sgm-navlink" href="${l.href}" style="color:#EDDCC2;transition:color 250ms ease">${esc(l.label)}</a>`
    ).join("");

    document.getElementById("sgm-stats").innerHTML = stats.map(st =>
      `<div data-reveal style="border-top:2px solid #C89B3C;padding:20px 12px 6px;text-align:center">
        <div style="font-family:'Khand',sans-serif;font-weight:700;font-size:2.5rem;line-height:1;color:#6E1414">${esc(st.n)}</div>
        <div style="font-family:'Khand',sans-serif;font-weight:600;font-size:0.9rem;color:#8A6420;margin-top:10px">${esc(st.l)}</div>
      </div>`
    ).join("");

    document.getElementById("sgm-timeline-list").innerHTML = stops.map(stop =>
      `<div data-stop data-reveal style="position:relative;margin-bottom:46px">
        <svg width="32" height="36" viewBox="0 0 32 36" aria-hidden="true" class="sgm-lamp" style="position:absolute;left:-57px;top:0;overflow:visible">
          <ellipse data-flame cx="16" cy="10" rx="3.5" ry="6.5" fill="#F2D8A7" style="opacity:0.12;transition:opacity 700ms ease,filter 700ms ease"></ellipse>
          <path data-bowl d="M5 20 h22 c0 8 -5.5 11 -11 11 c-5.5 0 -11 -3 -11 -11 Z" fill="#5C4212" stroke="#C89B3C" stroke-width="1" style="transition:fill 700ms ease"></path>
        </svg>
        <div style="font-family:'Khand',sans-serif;font-weight:600;font-size:0.92rem;color:#C89B3C">${esc(stop.time)}</div>
        <h3 style="font-weight:400;font-size:1.35rem;color:#F2D8A7;margin:4px 0 6px">${esc(stop.t)}</h3>
        <p style="margin:0;font-size:1rem;line-height:1.75;color:#D9BE96">${esc(stop.d)}</p>
      </div>`
    ).join("");

    document.getElementById("sgm-idols").innerHTML = idols.map((idol) =>
      `<img data-idol src="${idol.src}" alt="${esc(idol.alt)}" width="${idol.w}" height="${idol.h}" loading="lazy"
        ${idol.fallback ? `onerror="this.onerror=null;this.src='${idol.fallback}'"` : ""}
        style="position:absolute;left:10px;top:10px;width:calc(100% - 20px);height:calc(100% - 20px);object-fit:cover;opacity:0;transition:opacity 500ms ease">`
    ).join("");

    document.getElementById("sgm-gallery-track").innerHTML = gallery.map((ph, i) =>
      `<div class="sgm-gallery-slide${i === 0 ? " is-active" : ""}" data-slide="${i}">
        <div class="sgm-frame">
          <span class="sgm-frame-corner tl" aria-hidden="true"></span>
          <span class="sgm-frame-corner tr" aria-hidden="true"></span>
          <span class="sgm-frame-corner bl" aria-hidden="true"></span>
          <span class="sgm-frame-corner br" aria-hidden="true"></span>
          <div class="sgm-frame-photo">
            <img src="${ph.src}" alt="${esc(ph.alt)}" width="${ph.w}" height="${ph.h}" loading="${i === 0 ? "eager" : "lazy"}">
          </div>
        </div>
      </div>`
    ).join("");

    document.getElementById("sgm-gallery-dots").innerHTML = gallery.map((ph, i) =>
      `<button type="button" class="sgm-gallery-dot${i === 0 ? " is-active" : ""}" data-dot="${i}" aria-label="क्षणचित्र ${dv(i + 1)}"></button>`
    ).join("");

    document.getElementById("sgm-seva").innerHTML = seva.map(s =>
      `<div data-reveal class="sgm-seva-card" style="border:1px solid rgba(200,155,60,0.45);background:rgba(110,20,20,0.32);padding:30px 22px;text-align:center;transition:transform 300ms cubic-bezier(.2,.7,.3,1),border-color 300ms ease">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#C89B3C" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-bottom:16px"><path d="${s.d1}"></path>${s.d2 ? `<path d="${s.d2}"></path>` : ""}</svg>
        <h3 style="font-family:'Khand',sans-serif;font-weight:600;font-size:1.15rem;color:#F2D8A7;margin:0 0 8px">${esc(s.t)}</h3>
        <p style="margin:0;font-size:0.98rem;line-height:1.7;color:#D9BE96">${esc(s.d)}</p>
      </div>`
    ).join("");

    document.getElementById("sgm-committee").innerHTML = committee.map(mem =>
      `<div data-reveal class="sgm-committee-card" style="text-align:center;border:1px solid rgba(200,155,60,0.4);background:rgba(110,20,20,0.28);padding:10px 10px 20px;transition:transform 300ms cubic-bezier(.2,.7,.3,1),border-color 300ms ease">
        <img src="${mem.src}" alt="${esc(mem.alt)}" width="600" height="600" loading="lazy" style="display:block;width:100%;height:auto;border:1px solid rgba(200,155,60,0.45)">
        <div style="font-family:'Khand',sans-serif;font-weight:600;font-size:0.88rem;color:#C89B3C;margin-top:16px">${esc(mem.role)}</div>
        <div style="font-style:italic;font-size:1.05rem;color:#EDDCC2;margin-top:2px">नाव येथे</div>
      </div>`
    ).join("");
  }

  // ---- torana garland builder (procedural marigold string) ----
  const NS = "http://www.w3.org/2000/svg";
  let garlands = [];

  function bloom(x, y, s, rot) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)})`);
    const c = (r, fill, cx, cy) => {
      const e = document.createElementNS(NS, "circle");
      e.setAttribute("r", r); e.setAttribute("cx", cx || 0); e.setAttribute("cy", cy || 0); e.setAttribute("fill", fill);
      g.appendChild(e);
    };
    c(9, "#B34413");
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c(3.6, "#E0701C", Math.cos(a) * 6.4, Math.sin(a) * 6.4); }
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.4; c(2.6, "#F09A2E", Math.cos(a) * 3.6, Math.sin(a) * 3.6); }
    c(2, "#F7C04A");
    return g;
  }

  function leaf(x, y, s, rot) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)})`);
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", "M0 0 Q6 -7 16 -2 Q7 6 0 0 Z");
    p.setAttribute("fill", "#4F7A34"); p.setAttribute("stroke", "#3C5E27"); p.setAttribute("stroke-width", "0.6");
    g.appendChild(p);
    return g;
  }

  function buildGarlands() {
    garlands = [];
    document.querySelectorAll("svg[data-garland]").forEach((svg) => {
      const main = svg.dataset.garland === "main";
      const W = Math.max(300, Math.round(svg.clientWidth || 600));
      const H = main ? 130 : 64;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const g = document.createElementNS(NS, "g");
      g.dataset.k = main ? "1" : "0.5";
      g.style.transformBox = "view-box";
      g.style.transformOrigin = "50% 0%";
      svg.appendChild(g);
      const y0 = 4, sag = main ? Math.min(62, W * 0.085) : 24;
      const cx = W / 2, cy = y0 + sag * 2;
      const q = (t) => [2 * (1 - t) * t * cx + t * t * W, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0];
      for (const [off, w, col] of [[0, 2.2, "#8A6420"], [2.6, 1, "#C89B3C"]]) {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", `M0 ${y0 + off} Q ${cx} ${cy + off} ${W} ${y0 + off}`);
        p.setAttribute("fill", "none"); p.setAttribute("stroke", col); p.setAttribute("stroke-width", w);
        g.appendChild(p);
      }
      const n = Math.max(9, Math.round(W / (main ? 54 : 48)));
      const rnd = (i) => { const x = Math.sin(i * 127.1 + (main ? 1 : 7)) * 43758.55; return x - Math.floor(x); };
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const [x, y] = q(t);
        const drop = (main ? 9 : 5) + rnd(i) * (main ? 10 : 5);
        const th = document.createElementNS(NS, "line");
        th.setAttribute("x1", x); th.setAttribute("y1", y); th.setAttribute("x2", x); th.setAttribute("y2", y + drop);
        th.setAttribute("stroke", "#8A6420"); th.setAttribute("stroke-width", "1");
        g.appendChild(th);
        if (i % 3 === 2) g.appendChild(leaf(x, y + drop, (main ? 0.95 : 0.65) * (0.8 + rnd(i + 3) * 0.4), 70 + (rnd(i + 9) - 0.5) * 50));
        else g.appendChild(bloom(x, y + drop, (main ? 1 : 0.6) * (0.85 + rnd(i + 5) * 0.35), rnd(i + 11) * 360));
      }
      garlands.push(g);
    });
  }

  // ---- interactive behaviour ----
  function init() {
    render();

    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    buildGarlands();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { buildGarlands(); onScrollNav(); }, 250);
    });

    // nav shrink + blur past 80px
    const nav = document.getElementById("sgm-nav");
    function onScrollNav() {
      const s = scrollY > 80;
      nav.style.background = s ? "rgba(22,4,4,0.82)" : "transparent";
      nav.style.backdropFilter = s ? "blur(12px)" : "none";
      nav.style.webkitBackdropFilter = nav.style.backdropFilter;
      nav.style.padding = s ? "10px 28px" : "18px 28px";
      nav.style.borderBottomColor = s ? "rgba(200,155,60,0.35)" : "transparent";
      const logo = document.getElementById("sgm-logo");
      const mob = matchMedia("(max-width: 767px)").matches;
      if (logo) logo.style.height = s ? (mob ? "64px" : "84px") : (mob ? "96px" : "140px");
    }
    window.addEventListener("scroll", onScrollNav, { passive: true });
    onScrollNav();

    // torana sway: scroll velocity -> damped spring skew
    if (!rm && toranaSway) {
      let cur = 0, vel = 0, target = 0, last = scrollY;
      window.addEventListener("scroll", () => {
        const dy = scrollY - last; last = scrollY;
        target = Math.max(-7, Math.min(7, target + dy * 0.05));
      }, { passive: true });
      const tick = () => {
        target *= 0.9;
        vel += (target - cur) * 0.09; vel *= 0.85; cur += vel;
        for (const g of garlands) g.style.transform = `skewX(${(cur * +g.dataset.k).toFixed(3)}deg)`;
        requestAnimationFrame(tick);
      };
      tick();
    }

    // countdown — गणेश चतुर्थी २०२६ अंदाजे १४ सप्टेंबर
    const targetDate = new Date(festivalDate + "T00:00:00+05:30");
    function upd() {
      const ms = targetDate - Date.now();
      const label = document.getElementById("sgm-cd-label"), row = document.getElementById("sgm-cd-row");
      if (!label || !row) return;
      if (ms <= 0) { label.textContent = "गणपती बाप्पा मोरया! उत्सव सुरू आहे"; row.style.display = "none"; clearInterval(cdTimer); return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      [[d, "cd-d"], [h, "cd-h"], [m, "cd-m"], [s, "cd-s"]].forEach(([v, id]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = dv(String(v).padStart(2, "0"));
      });
    }
    upd();
    const cdTimer = setInterval(upd, 1000);

    // scroll reveals
    const reveals = [...document.querySelectorAll("[data-reveal]")];
    if (!rm) {
      reveals.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(16px)"; });
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
          const delay = Math.max(0, sibs.indexOf(el)) * 60;
          el.style.transition = `opacity 400ms cubic-bezier(.2,.7,.3,1) ${delay}ms, transform 400ms cubic-bezier(.2,.7,.3,1) ${delay}ms`;
          el.style.opacity = "1"; el.style.transform = "none";
          io.unobserve(el);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
      reveals.forEach((el) => io.observe(el));
    }

    // brass lamps light up along the पालखी मार्ग
    const lio = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const f = e.target.querySelector("[data-flame]"), b = e.target.querySelector("[data-bowl]");
        if (f) { f.style.opacity = "1"; if (!rm) f.style.filter = "drop-shadow(0 0 7px rgba(242,216,167,0.9))"; }
        if (b) b.style.fill = "#C89B3C";
        lio.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-stop]").forEach((s) => lio.observe(s));

    // year scrubber
    const range = document.getElementById("idol-range");
    if (range) {
      const imgs = [...document.querySelectorAll("[data-idol]")];
      const yl = document.getElementById("idol-year");
      const set = () => {
        const i = +range.value;
        imgs.forEach((im, k) => im.style.opacity = k === i ? "1" : "0");
        if (yl) yl.textContent = "इ.स. " + dv(2015 + i);
      };
      range.addEventListener("input", set); set();
    }

    // क्षणचित्रे slideshow
    const track = document.getElementById("sgm-gallery-track");
    const dotsWrap = document.getElementById("sgm-gallery-dots");
    const prevBtn = document.getElementById("sgm-gallery-prev");
    const nextBtn = document.getElementById("sgm-gallery-next");
    if (track && dotsWrap && gallery.length) {
      const slides = [...track.querySelectorAll(".sgm-gallery-slide")];
      const dots = [...dotsWrap.querySelectorAll(".sgm-gallery-dot")];
      let idx = 0, timer;
      const show = (i) => {
        idx = (i + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle("is-active", k === idx));
        dots.forEach((d, k) => d.classList.toggle("is-active", k === idx));
      };
      const next = () => show(idx + 1);
      const prev = () => show(idx - 1);
      const restart = () => {
        clearInterval(timer);
        if (!rm) timer = setInterval(next, 5000);
      };
      prevBtn.addEventListener("click", () => { prev(); restart(); });
      nextBtn.addEventListener("click", () => { next(); restart(); });
      dots.forEach((d, k) => d.addEventListener("click", () => { show(k); restart(); }));
      const wrap = track.closest(".sgm-gallery-slideshow");
      wrap.addEventListener("mouseenter", () => clearInterval(timer));
      wrap.addEventListener("mouseleave", restart);
      let touchX = null;
      track.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
      track.addEventListener("touchend", (e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); restart(); }
        touchX = null;
      }, { passive: true });
      restart();
    }

    // lightbox
    const lb = document.getElementById("sgm-lightbox"), lbi = document.getElementById("sgm-lightbox-img"), lbc = document.getElementById("sgm-lightbox-cap");
    if (track && lb) {
      track.addEventListener("click", (e) => {
        const img = e.target.closest("img"); if (!img) return;
        lbi.src = img.src; lbi.alt = img.alt; lbc.textContent = img.alt;
        lb.style.display = "flex";
      });
      lb.addEventListener("click", () => lb.style.display = "none");
      window.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.style.display = "none"; });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
