/* California Cookhouse — interazioni e animazioni.
 * GSAP + ScrollTrigger per le animazioni, Lenis per lo scroll morbido.
 * Tutto il contenuto resta leggibile anche senza JS o con "riduci movimento". */
(() => {
  "use strict";

  const D = window.CCH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animate = hasGsap && !reduce;
  const img = (name) => `img/${name}.webp`;

  if (!animate) root.classList.add("no-anim");
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------ Lenis */
  let lenis = null;
  if (animate && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const headerH = () => $(".site-header").offsetHeight;
  function scrollToTarget(target) {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    const offset = el.id === "main" ? 0 : -headerH() + 1;
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? "auto" : "smooth" });
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    if (a.dataset.openCat) selectCategory(a.dataset.openCat, false);
    if (root.classList.contains("nav-open")) closeNav(true);
    scrollToTarget(target);
    history.replaceState(null, "", id);
  });

  /* ------------------------------------------------------------------ Header */
  const header = $(".site-header");
  let lastY = window.scrollY;
  function onScrollHeader(y) {
    header.classList.toggle("is-solid", y > 40);
    const down = y > lastY + 4;
    const up = y < lastY - 4;
    if (!root.classList.contains("nav-open")) {
      if (down && y > 260) header.classList.add("is-hidden");
      else if (up || y < 260) header.classList.remove("is-hidden");
    }
    root.classList.toggle("header-visible", !header.classList.contains("is-hidden"));
    lastY = y;
  }
  if (lenis) lenis.on("scroll", ({ scroll }) => onScrollHeader(scroll));
  else window.addEventListener("scroll", () => onScrollHeader(window.scrollY), { passive: true });
  onScrollHeader(window.scrollY);

  /* ------------------------------------------------------------------ Menu di navigazione */
  const navToggle = $("#nav-toggle");
  const navPanel = $("#nav-panel");
  function openNav() {
    navPanel.hidden = false;
    root.classList.add("nav-open");
    header.classList.remove("is-hidden");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.querySelector(".pill-label").textContent = "Chiudi";
    if (lenis) lenis.stop();
    document.body.style.overflow = "hidden";
    if (animate) {
      gsap.fromTo(navPanel, { clipPath: "ellipse(150% 0% at 50% 0%)" }, { clipPath: "ellipse(150% 150% at 50% 0%)", duration: 0.9, ease: "power3.inOut" });
      gsap.fromTo($$(".nav-list li", navPanel), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.05, delay: 0.25, ease: "power3.out" });
    } else navPanel.style.clipPath = "none";
    setTimeout(() => $(".nav-list a", navPanel).focus({ preventScroll: true }), 60);
  }
  function closeNav(fromLink) {
    const done = () => {
      navPanel.hidden = true;
      root.classList.remove("nav-open");
      if (!fromLink) navToggle.focus({ preventScroll: true });
    };
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.querySelector(".pill-label").textContent = "Menu";
    if (lenis) lenis.start();
    document.body.style.overflow = "";
    if (animate) gsap.to(navPanel, { clipPath: "ellipse(150% 0% at 50% 0%)", duration: 0.7, ease: "power3.inOut", onComplete: done });
    else done();
  }
  navToggle.addEventListener("click", () => (navToggle.getAttribute("aria-expanded") === "true" ? closeNav() : openNav()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("nav-open")) closeNav();
    if (e.key === "Tab" && root.classList.contains("nav-open")) {
      const f = [navToggle, ...$$("a", navPanel)];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ------------------------------------------------------------------ Split del testo */
  function splitChars(el) {
    const text = el.textContent;
    el.setAttribute("aria-hidden", "true");
    el.textContent = "";
    for (const c of text) {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = c === " " ? " " : c;
      el.appendChild(s);
    }
  }
  function splitLines(el) {
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map((p) => `<span class="rl"><span class="rl-inner">${p.trim()}</span></span>`).join("");
  }
  const heroTitle = $(".hero-title");
  heroTitle.setAttribute("aria-label", "California Cookhouse: the real west coast food");
  if (animate) {
    $$(".hero-title .split").forEach(splitChars);
    $$(".reveal-lines").forEach(splitLines);
  }

  /* ------------------------------------------------------------------ Menu (dati) */
  const tabsEl = $("#menu-tabs");
  const panel = $("#menu-panel");
  const visual = $(".menu-visual");
  const visualImg = $("#menu-visual-img");
  const visualNote = $("#menu-visual-note");
  let currentCat = null;

  const TAGS = {
    veg: '<span class="tag tag-veg" title="Vegetariano">V</span>',
    gf: '<span class="tag tag-gf" title="Senza glutine">GF</span>',
    hot: '<span class="tag tag-hot" title="Piccante">🌶</span>',
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  D.menu.forEach((cat, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "menu-tab";
    b.id = `tab-${cat.id}`;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "menu-panel");
    b.setAttribute("aria-selected", "false");
    b.tabIndex = i === 0 ? 0 : -1;
    b.dataset.cat = cat.id;
    if (cat.theme) b.dataset.theme = cat.theme;
    b.textContent = cat.name;
    tabsEl.appendChild(b);
  });

  function renderItem(it, cat) {
    const price = Array.isArray(it.p)
      ? `<span class="item-price two"><span aria-label="${cat.sizes[0]}">${esc(it.p[0])}</span><span aria-label="${cat.sizes[1]}">${esc(it.p[1])}</span></span>`
      : `<span class="item-price">${esc(it.p)}</span>`;
    const tags = (it.t || []).map((t) => TAGS[t]).join("");
    const name = it.img ? `<button type="button" data-img="${it.img}">${esc(it.n)}</button>` : esc(it.n);
    const meta = [it.k ? `<span class="item-kcal">${it.k} kcal</span>` : "", it.badge ? `<span class="item-badge">${esc(it.badge)}</span>` : ""].join(" ");
    return `<li class="item"${it.img ? ` data-img="${it.img}" data-name="${esc(it.n)}"` : ""}>
      <div class="item-top"><span class="item-name">${name}</span>${tags ? `<span class="item-tags">${tags}</span>` : ""}<span class="item-dots" aria-hidden="true"></span>${price}</div>
      <p class="item-desc">${esc(it.d)} ${meta}</p>
      ${(it.o || []).map((o) => `<p class="item-opt">${esc(o)}</p>`).join("")}
    </li>`;
  }

  function setVisual(name, note, pop = true) {
    if (!name) return;
    const src = img(name);
    visualNote.textContent = note ? note.toLowerCase() : "";
    if (visualImg.getAttribute("src") === src) return;
    const swap = () => {
      visualImg.src = src;
      visualImg.alt = "";
    };
    if (animate && pop) {
      gsap.killTweensOf(visualImg);
      gsap.to(visualImg, {
        scale: 0.6, rotation: -14, opacity: 0, duration: 0.18, ease: "power2.in",
        onComplete: () => {
          swap();
          gsap.fromTo(visualImg, { scale: 0.6, rotation: 14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: "back.out(1.8)" });
        },
      });
    } else swap();
  }

  function selectCategory(id, focusTab) {
    const cat = D.menu.find((c) => c.id === id) || D.menu[0];
    if (currentCat === cat.id) return;
    currentCat = cat.id;
    $$(".menu-tab", tabsEl).forEach((t) => {
      const on = t.dataset.cat === cat.id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) {
        panel.setAttribute("aria-labelledby", t.id);
        const left = t.offsetLeft - tabsEl.clientWidth / 2 + t.clientWidth / 2;
        tabsEl.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
        if (focusTab) t.focus();
      }
    });
    visual.dataset.theme = cat.theme || "";
    const featured = cat.items.find((it) => it.img === cat.img);
    setVisual(cat.img, featured ? featured.n : cat.name);

    panel.innerHTML = `
      <div class="panel-head panel-anim">
        <span class="panel-kicker">${esc(cat.kicker || "")}</span>
        <h3 class="panel-title">${esc(cat.name)}</h3>
        <p class="panel-intro">${esc(cat.intro || "")}</p>
      </div>
      ${cat.sizes ? `<div class="panel-sizes" aria-hidden="true"><span>${cat.sizes[0]}</span><span>${cat.sizes[1]}</span></div>` : ""}
      <ul class="items">${cat.items.map((it) => renderItem(it, cat)).join("")}</ul>
      ${cat.extras ? `<div class="extras">${cat.extras.map((x) => `<div class="extra panel-anim"><h4>${esc(x.h)}</h4><p>${esc(x.l)}</p></div>`).join("")}</div>` : ""}`;

    // precarica le foto dei piatti della categoria
    cat.items.forEach((it) => { if (it.img) { const im = new Image(); im.src = img(it.img); } });

    if (animate) {
      gsap.fromTo($$(".panel-anim, .item", panel), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.035, ease: "power3.out", clearProps: "transform" });
    }
    if (animate) ScrollTrigger.refresh();
  }

  tabsEl.addEventListener("click", (e) => {
    const t = e.target.closest(".menu-tab");
    if (t) selectCategory(t.dataset.cat, false);
  });
  tabsEl.addEventListener("keydown", (e) => {
    const tabs = $$(".menu-tab", tabsEl);
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n !== null) { e.preventDefault(); selectCategory(tabs[n].dataset.cat, true); }
  });
  const itemImg = (e) => {
    const li = e.target.closest(".item[data-img]");
    if (li) setVisual(li.dataset.img, li.dataset.name);
  };
  panel.addEventListener("mouseover", itemImg);
  panel.addEventListener("focusin", itemImg);
  panel.addEventListener("click", (e) => {
    const li = e.target.closest(".item[data-img]");
    if (!li) return;
    setVisual(li.dataset.img, li.dataset.name);
    if (window.innerWidth <= 980 && e.target.closest("button")) scrollToTarget(visual);
  });
  selectCategory(D.menu[0].id, false);

  $("#allergen-list").innerHTML = D.allergens.map((a) => `<li>${esc(a)}</li>`).join("");

  /* ------------------------------------------------------------------ Sedi */
  const DAYS = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return (h === 0 && m === 0 ? 24 * 60 : h * 60 + m); };
  const slotsFor = (loc, day) => [loc.lunch, day === 5 || day === 6 ? loc.dinnerWeekend : loc.dinner];
  function romeNow() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
  }
  function statusFor(loc) {
    const { day, min } = romeNow();
    const slots = slotsFor(loc, day);
    for (const [a, b] of slots) {
      if (min >= toMin(a) && min < toMin(b)) return { open: true, text: `Aperto ora · chiude alle ${b === "00:00" ? "24:00" : b}` };
    }
    for (const [a] of slots) if (min < toMin(a)) return { open: false, text: `Chiuso · apre alle ${a}` };
    return { open: false, text: `Chiuso · apre domani alle ${slotsFor(loc, (day + 1) % 7)[0][0]}` };
  }
  const fmt = (s) => `${s[0]}–${s[1] === "00:00" ? "24:00" : s[1]}`;
  function hoursRows(loc) {
    const today = romeNow().day;
    const rows = [
      { label: "Lun – Gio", days: [1, 2, 3, 4], s: [loc.lunch, loc.dinner] },
      { label: "Ven – Sab", days: [5, 6], s: [loc.lunch, loc.dinnerWeekend] },
      { label: "Domenica", days: [0], s: [loc.lunch, loc.dinner] },
    ];
    return rows.map((r) => `<tr${r.days.includes(today) ? ' class="is-today"' : ""}><th scope="row">${r.label}</th><td>${fmt(r.s[0])} · ${fmt(r.s[1])}</td></tr>`).join("");
  }
  const placesList = $("#places-list");
  placesList.innerHTML = D.locations.map((loc) => `
    <article class="place" id="sede-${loc.id}" aria-labelledby="sede-${loc.id}-t">
      <figure class="polaroid">
        <img src="${img(loc.img)}" alt="Il locale California Cookhouse ${esc(loc.name)}" loading="lazy" width="1400" height="1100">
        <figcaption>${esc(loc.name)}</figcaption>
      </figure>
      <div class="place-info">
        <h3 id="sede-${loc.id}-t">${esc(loc.name)}</h3>
        <p class="place-since">${esc(loc.since)}</p>
        <p class="place-addr">${esc(loc.address)}, ${esc(loc.cap)}<br><a href="tel:${loc.telHref}">Tel. ${esc(loc.tel)}</a></p>
        <span class="status" data-status="${loc.id}" role="status"></span>
        <table class="hours"><caption class="sr-only">Orari di ${esc(loc.name)}: pranzo e cena</caption><tbody>${hoursRows(loc)}</tbody></table>
        <p class="place-delivery"><strong>Consegna a domicilio:</strong> ${esc(loc.delivery)}. Ordine minimo ${esc(loc.minOrder)}, ${esc(loc.zone)}.</p>
        <div class="place-ctas">
          <a class="pill pill-red" href="${loc.maps}" target="_blank" rel="noopener">Google Maps</a>
          <a class="pill pill-line" href="tel:${loc.telHref}">Chiama</a>
          <a class="pill pill-line" href="${D.orderUrl}" target="_blank" rel="noopener">Ordina</a>
        </div>
      </div>
    </article>`).join("");
  function refreshStatus() {
    D.locations.forEach((loc) => {
      const el = $(`[data-status="${loc.id}"]`);
      const s = statusFor(loc);
      el.textContent = s.text;
      el.classList.toggle("is-open", s.open);
    });
  }
  refreshStatus();
  setInterval(refreshStatus, 60000);

  $("#year").textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------ Marquee */
  const marquees = $$("[data-marquee]").map((m) => ({
    track: $(".marquee-track", m),
    dir: Number(m.dataset.dir || 1),
    speed: Number(m.dataset.speed || 1),
    x: 0,
    half: 0,
  }));
  const measureMarquees = () => marquees.forEach((m) => { m.half = m.track.scrollWidth / 2; });
  window.addEventListener("resize", measureMarquees);
  window.addEventListener("load", measureMarquees);
  measureMarquees();
  let scrollVel = 0;
  if (lenis) lenis.on("scroll", (l) => { scrollVel = l.velocity; });
  function tickMarquees(dt) {
    const boost = Math.min(Math.abs(scrollVel) * 0.9, 18);
    const sign = scrollVel < -0.5 ? -1 : 1;
    marquees.forEach((m) => {
      const half = m.half;
      if (!half) return;
      m.x -= (1.1 + boost) * m.speed * m.dir * sign * dt * 60;
      if (m.x <= -half) m.x += half;
      if (m.x > 0) m.x -= half;
      m.track.style.transform = `translate3d(${m.x}px,0,0)`;
    });
    scrollVel *= 0.92;
  }
  if (animate) gsap.ticker.add((t, dt) => tickMarquees(Math.min(dt, 50) / 1000));

  /* ------------------------------------------------------------------ Percorso delle sedi */
  const route = $("[data-route]");
  const routePath = $(".route-path", route);
  const palm = $(".route-palm", route);
  const svgNS = "http://www.w3.org/2000/svg";
  let routeLen = routePath.getTotalLength();
  let maskPath = null;
  if (animate) {
    const svg = $(".route-svg", route);
    const defs = document.createElementNS(svgNS, "defs");
    const mask = document.createElementNS(svgNS, "mask");
    mask.setAttribute("id", "route-mask");
    mask.setAttribute("maskUnits", "userSpaceOnUse");
    mask.setAttribute("x", "-100"); mask.setAttribute("y", "-100");
    mask.setAttribute("width", "1400"); mask.setAttribute("height", "1600");
    maskPath = document.createElementNS(svgNS, "path");
    maskPath.setAttribute("d", routePath.getAttribute("d"));
    maskPath.setAttribute("fill", "none");
    maskPath.setAttribute("stroke", "#fff");
    maskPath.setAttribute("stroke-width", "60");
    maskPath.style.strokeDasharray = routeLen;
    maskPath.style.strokeDashoffset = routeLen;
    mask.appendChild(maskPath);
    defs.appendChild(mask);
    svg.prepend(defs);
    routePath.setAttribute("mask", "url(#route-mask)");
  }
  function placePalm(p) {
    const pt = routePath.getPointAtLength(routeLen * p);
    const w = route.clientWidth, h = route.clientHeight;
    palm.style.transform = `translate(${(pt.x / 1200) * w}px, ${(pt.y / 1400) * h}px) rotate(${Math.sin(p * 18) * 12}deg)`;
  }
  placePalm(animate ? 0 : 0.02);

  /* ------------------------------------------------------------------ Contatori */
  function counters() {
    $$("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count);
      const start = end > 1000 ? end - 30 : 0;
      const o = { v: start };
      el.textContent = String(start);
      gsap.to(o, {
        v: end, duration: 1.6, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top bottom", once: true },
        onUpdate: () => { el.textContent = String(Math.round(o.v)); },
      });
    });
  }

  /* ------------------------------------------------------------------ Loader e animazioni */
  const loader = $("#loader");
  const STATUS = ["Sforniamo i bun…", "Maciniamo la carne grass fed…", "Prepariamo le salse homemade…", "Verdura fresca ogni mattina…", "California without jet lag!"];

  function runLoader() {
    return new Promise((resolve) => {
      if (!animate) { loader.remove(); resolve(); return; }
      let seen = false;
      try { seen = sessionStorage.getItem("cch-intro") === "1"; sessionStorage.setItem("cch-intro", "1"); } catch (_) { /* storage non disponibile */ }
      if (lenis) lenis.stop();
      const status = $(".loader-status", loader);
      const layers = ["lb-bottom", "lb-patty", "lb-cheese", "lb-lettuce", "lb-top"].map((c) => $(`.${c}`, loader));
      const ready = Promise.all([
        document.fonts ? document.fonts.ready : Promise.resolve(),
        new Promise((r) => { const h = $(".hero-food img"); if (h.complete) r(); else { h.addEventListener("load", r, { once: true }); h.addEventListener("error", r, { once: true }); } }),
      ]);
      const tl = gsap.timeline();
      layers.forEach((l, i) => {
        tl.fromTo(l, { y: -220, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "bounce.out" }, i * 0.36)
          .call(() => { status.textContent = STATUS[i]; }, null, i * 0.36)
          .to(".loader-bar span", { width: `${((i + 1) / layers.length) * 100}%`, duration: 0.36, ease: "none" }, i * 0.36);
      });
      tl.to(".loader-burger", { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: "power1.inOut" }, ">-0.05");
      if (seen) tl.timeScale(2.2);
      const minTime = new Promise((r) => tl.eventCallback("onComplete", r));
      Promise.all([ready, minTime]).then(() => {
        gsap.timeline({
          onComplete: () => { loader.remove(); if (lenis) lenis.start(); },
        })
          .to(".loader-inner", { y: -60, opacity: 0, duration: 0.35, ease: "power2.in" })
          .to($$(".loader-band", loader).reverse(), { yPercent: -122, duration: 1.05, stagger: 0.11, ease: "power3.inOut" }, "-=0.05")
          .call(resolve, null, 0.55);
      });
    });
  }

  function heroIntro() {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero-title .ch", { yPercent: 115, rotation: 8, duration: 1.1, stagger: 0.035 })
      .from(".hero-food", { yPercent: 70, scale: 0.55, rotation: -10, opacity: 0, duration: 1.3, ease: "back.out(1.4)" }, 0.25)
      .from(".hero-burrito", { xPercent: -80, rotation: -40, opacity: 0, duration: 1.1 }, 0.5)
      .from(".hero-tacos", { xPercent: 80, rotation: 40, opacity: 0, duration: 1.1 }, 0.55)
      .from(".hero .sticker", { scale: 0, rotation: -40, duration: 0.8, stagger: 0.12, ease: "back.out(2.2)" }, 0.7)
      .from(".hero-stamp", { scale: 0, rotation: -200, duration: 1.1, ease: "back.out(1.6)" }, 0.8)
      .from(".hand-note", { opacity: 0, y: 14, duration: 0.6, stagger: 0.15 }, 1.0)
      .from(".hero-foot > *", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.9)
      .from(".site-header", { yPercent: -100, duration: 0.8, clearProps: "transform" }, 0.6);
    tl.eventCallback("onComplete", heroScroll);
    $$(".hand-note path").forEach((p) => {
      const L = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 0.9, delay: 1.15, ease: "power2.out" });
    });
  }

  // Hero: le due righe si separano, il burger sale verso chi guarda (dopo l'ingresso)
  function heroScroll() {
    gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
      .to(".hl-1", { xPercent: -12 }, 0)
      .to(".hl-2", { xPercent: 10 }, 0)
      .to(".hero-food", { yPercent: -18, scale: 1.12, rotation: 5 }, 0)
      .to(".hero-stamp", { rotation: "+=160", yPercent: -40 }, 0)
      .to(".hero .sticker", { yPercent: -120 }, 0);
  }

  function scrollAnimations() {

    // Parallasse generica
    $$("[data-speed]").forEach((el) => {
      const sp = Number(el.dataset.speed);
      const rot = Number(el.dataset.rot || 0);
      const trig = el.closest("section") || el;
      gsap.fromTo(el, { y: () => sp * 260, rotation: () => -rot / 2 }, {
        y: () => -sp * 260, rotation: () => rot / 2, ease: "none",
        scrollTrigger: { trigger: trig, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
    });

    // Titoli a righe
    $$(".reveal-lines").forEach((el) => {
      gsap.from($$(".rl-inner", el), { yPercent: 110, rotation: 4, duration: 1.05, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
    ScrollTrigger.batch(".reveal-up", {
      start: "top 90%", once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "transform" }),
    });
    ScrollTrigger.batch(".reveal-pop", {
      start: "top 90%", once: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "back.out(2.4)" }),
    });

    // Storia: le polaroid partono impilate e si aprono a ventaglio
    gsap.from(".fan-card", {
      x: 0, xPercent: 0, rotation: (i) => [-3, 0, 3][i], y: 120, scale: 0.86,
      ease: "power2.out",
      scrollTrigger: { trigger: ".cards-fan", start: "top 95%", end: "center 55%", scrub: 1 },
    });

    // Filosofia
    gsap.fromTo(".philo-food", { rotation: -10, y: 60, scale: 0.85 }, { rotation: 8, y: -40, scale: 1.05, ease: "none", scrollTrigger: { trigger: ".philo-stage", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".pillars-l .pillar", { x: -80, opacity: 0, rotation: -12, stagger: 0.12, duration: 0.9, ease: "back.out(1.4)", scrollTrigger: { trigger: ".philo-stage", start: "top 75%", once: true } });
    gsap.from(".pillars-r .pillar", { x: 80, opacity: 0, rotation: 12, stagger: 0.12, duration: 0.9, ease: "back.out(1.4)", scrollTrigger: { trigger: ".philo-stage", start: "top 75%", once: true } });
    counters();

    // Foto a tutto schermo: si apre dalla cornice arrotondata
    gsap.timeline({ scrollTrigger: { trigger: ".bleed", start: "top 85%", end: "top top", scrub: true } })
      .fromTo(".bleed-frame", { clipPath: "inset(14% 10% 14% 10% round 60px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
      .fromTo(".bleed-frame img", { scale: 1.35 }, { scale: 1.05, ease: "none" }, 0)
      .from(".bleed-copy", { yPercent: 60, opacity: 0, ease: "none" }, 0.4);

    // Menu: il disco ruota con lo scroll
    gsap.to("#menu-visual-img", { rotation: 6, ease: "none", scrollTrigger: { trigger: ".menu-body", start: "top bottom", end: "bottom top", scrub: true } });

    // Sedi: il percorso tratteggiato si disegna e la palma lo segue
    ScrollTrigger.create({
      trigger: route, start: "top 70%", end: "bottom 60%", scrub: 0.6,
      onUpdate: (st) => {
        if (maskPath) maskPath.style.strokeDashoffset = String(routeLen * (1 - st.progress));
        placePalm(st.progress);
      },
      onRefresh: () => { routeLen = routePath.getTotalLength(); },
    });
    $$(".place").forEach((p, i) => {
      gsap.from($(".polaroid", p), { y: 90, rotation: i % 2 ? 18 : -18, opacity: 0, duration: 1, ease: "back.out(1.3)", scrollTrigger: { trigger: p, start: "top 82%", once: true } });
      gsap.from($(".place-info", p), { y: 60, opacity: 0, duration: 0.9, delay: 0.12, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 82%", once: true } });
    });

    // App e lavoro
    gsap.from(".order-visual img", { rotation: 8, yPercent: 14, ease: "none", scrollTrigger: { trigger: ".order", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(".jobs-visual > img:first-child", { clipPath: "inset(30% 20% 30% 20% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 30px)", ease: "none", scrollTrigger: { trigger: ".jobs-visual", start: "top 90%", end: "center 55%", scrub: true } });
    gsap.from(".jobs-sticker", { rotation: -200, scale: 0, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".jobs-visual", start: "top 60%", once: true } });

    // Logo gigante del footer
    gsap.from(".logo-giant", { yPercent: 60, scaleY: 0.4, transformOrigin: "50% 100%", ease: "power3.out", scrollTrigger: { trigger: ".site-footer", start: "top 80%", end: "bottom bottom", scrub: 1 } });
  }

  /* ------------------------------------------------------------------ Footer: i piatti cadono sul logo */
  function footerPhysics() {
    const stage = $("#footer-stage");
    const logo = $(".logo-giant", stage);
    const names = ["c-fries", "c-onion-rings", "c-falafel", "c-chicken-nuggets", "c-taco-said", "c-churros", "c-chili-cheese", "c-nutella-burger", "c-taco-carnitas", "c-burger-classic"];
    let bodies = [];
    let running = false, started = false, raf = 0;
    let W = 0, H = 0, floor = 0, size = 90;
    // la chioma della palma del logo fa da ostacolo: i piatti ci rotolano sopra
    const palmTree = { x: 0, y: 0, r: 0 };

    function measure() {
      W = stage.clientWidth;
      H = stage.clientHeight;
      size = Math.max(64, Math.min(128, W / 11));
      floor = logo.offsetTop + logo.offsetHeight * 0.4;
      palmTree.x = logo.offsetLeft + logo.offsetWidth * 0.485;
      palmTree.y = logo.offsetTop + logo.offsetHeight * 0.2;
      palmTree.r = logo.offsetWidth * 0.06;
      bodies.forEach((b) => { b.r = size * 0.42; b.el.style.width = `${size}px`; });
    }
    function spawn() {
      measure();
      bodies = names.map((n, i) => {
        const el = document.createElement("img");
        el.src = img(n);
        el.alt = "";
        el.className = "food-drop";
        el.draggable = false;
        el.style.width = `${size}px`;
        stage.appendChild(el);
        return { el, x: W * (0.08 + 0.84 * ((i * 0.37) % 1)), y: -size * (1 + i * 0.9), vx: (Math.random() - 0.5) * 4, vy: 0, r: size * 0.42, a: Math.random() * 360, va: (Math.random() - 0.5) * 8, drag: false };
      });
    }
    function staticPile() {
      measure();
      bodies.forEach((b, i) => { b.x = W * (0.06 + 0.88 * (i / (bodies.length - 1))); b.y = floor - b.r; b.a = (i * 47) % 40 - 20; });
      draw();
    }
    function step() {
      const g = 0.55;
      for (const b of bodies) {
        if (b.drag) continue;
        b.vy += g;
        b.vx *= 0.995; b.vy *= 0.995;
        b.x += b.vx; b.y += b.vy; b.a += b.va;
        if (b.y + b.r > floor) { b.y = floor - b.r; b.vy *= -0.38; b.vx *= 0.86; b.va = b.vx * 2; }
        if (b.x - b.r < 0) { b.x = b.r; b.vx *= -0.6; }
        if (b.x + b.r > W) { b.x = W - b.r; b.vx *= -0.6; }
        const px = b.x - palmTree.x, py = b.y - palmTree.y;
        const pd = Math.hypot(px, py) || 0.01, pmin = b.r + palmTree.r;
        if (pd < pmin) {
          const nx = px / pd, ny = py / pd;
          b.x = palmTree.x + nx * pmin; b.y = palmTree.y + ny * pmin;
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) { b.vx -= 1.5 * vn * nx; b.vy -= 1.5 * vn * ny; }
          b.vx += nx * 0.4;
        }
      }
      for (let k = 0; k < 3; k++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const A = bodies[i], B = bodies[j];
            const dx = B.x - A.x, dy = B.y - A.y;
            const d = Math.hypot(dx, dy) || 0.01, min = A.r + B.r;
            if (d < min) {
              const push = (min - d) / 2, nx = dx / d, ny = dy / d;
              if (!A.drag) { A.x -= nx * push; A.y -= ny * push; }
              if (!B.drag) { B.x += nx * push; B.y += ny * push; }
              const rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
              if (rv < 0) {
                const imp = -rv * 0.6;
                if (!A.drag) { A.vx -= imp * nx; A.vy -= imp * ny; }
                if (!B.drag) { B.vx += imp * nx; B.vy += imp * ny; }
              }
            }
          }
        }
      }
      draw();
    }
    function draw() {
      for (const b of bodies) b.el.style.transform = `translate3d(${b.x - size / 2}px, ${b.y - size / 2}px, 0) rotate(${b.a}deg)`;
    }
    function loop() { step(); raf = running ? requestAnimationFrame(loop) : 0; }

    // trascinamento
    let grabbed = null, last = null;
    stage.addEventListener("pointerdown", (e) => {
      const b = bodies.find((x) => x.el === e.target);
      if (!b) return;
      grabbed = b; b.drag = true; last = { x: e.clientX, y: e.clientY, t: performance.now() };
      b.el.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!grabbed) return;
      const r = stage.getBoundingClientRect();
      const now = performance.now();
      const dt = Math.max(16, now - last.t);
      grabbed.vx = ((e.clientX - last.x) / dt) * 16;
      grabbed.vy = ((e.clientY - last.y) / dt) * 16;
      grabbed.x = e.clientX - r.left; grabbed.y = Math.min(e.clientY - r.top, floor - grabbed.r);
      last = { x: e.clientX, y: e.clientY, t: now };
      if (!running) draw();
    });
    const release = () => { if (grabbed) { grabbed.drag = false; grabbed = null; } };
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointercancel", release);

    const io = new IntersectionObserver((entries) => {
      const vis = entries[0].isIntersecting;
      if (vis && !started) {
        started = true;
        spawn();
        if (!animate) { staticPile(); return; }
      }
      if (!animate) return;
      running = vis;
      if (running && !raf) loop();
    }, { threshold: 0.15 });
    io.observe(stage);
    window.addEventListener("resize", () => { if (started) { measure(); if (!animate) staticPile(); } });
  }

  /* ------------------------------------------------------------------ Avvio */
  footerPhysics();
  runLoader().then(() => {
    if (!animate) return;
    heroIntro();
    scrollAnimations();
    ScrollTrigger.refresh();
  });
  window.addEventListener("load", () => { if (animate) ScrollTrigger.refresh(); });
})();
