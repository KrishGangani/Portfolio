/* ===================================================================
   KG // LUMEN — NAVIGATION, COMMAND PALETTE, TOGGLES, UI HELPERS (§10)
   =================================================================== */
window.KG = window.KG || {};

KG.ui = (function () {
  "use strict";

  var nav, palette, paletteInput, paletteResults, progress, soundBtn, themeBtn, plainBtn;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    // scroll progress
    progress = el("div", "scroll-progress"); document.body.appendChild(progress);

    // top nav
    nav = el("nav", "nav"); nav.setAttribute("aria-label", "Primary");
    var links = KG.data.nav.map(function (n) {
      return "<a href='#" + n.path + "' data-path='" + n.path + "'>" + n.label + "</a>";
    }).join("");
    nav.innerHTML =
      "<a class='wordmark' href='#/' aria-label='KG LUMEN — home'>KG <b>·</b> LUMEN</a>" +
      "<div class='links'>" + links + "</div>" +
      "<div class='spacer'></div>" +
      "<div class='nav-actions'>" +
        "<button class='icon-btn theme-btn' aria-label='Toggle light or dark theme' title='Theme'>◐</button>" +
        "<button class='icon-btn sound-btn' aria-label='Toggle sound' title='Sound'>♪</button>" +
        "<button class='icon-btn plain-btn' aria-label='Toggle plain / recruiter view' title='Plain view'>❏</button>" +
        "<a class='btn primary label-cta' href='#/contact'>Let's build →</a>" +
        "<button class='icon-btn nav-menu-btn' aria-label='Open menu' title='Menu (press / )'>☰</button>" +
      "</div>";
    document.body.appendChild(nav);

    themeBtn = nav.querySelector(".theme-btn");
    soundBtn = nav.querySelector(".sound-btn");
    plainBtn = nav.querySelector(".plain-btn");

    updateThemeBtn();
    themeBtn.addEventListener("click", function () { var t = KG.store.toggleTheme(); updateThemeBtn(); KG.audio.play("theme"); toast(t === "dark" ? "CRED mode · dark" : "Daylight · light"); });
    soundBtn.addEventListener("click", toggleSound);
    plainBtn.setAttribute("aria-pressed", KG.store.get("plain") ? "true" : "false");
    plainBtn.addEventListener("click", function () {
      var p = !KG.store.get("plain"); KG.store.setPlain(p); KG.audio.play("toggle");
      plainBtn.setAttribute("aria-pressed", p ? "true" : "false");
      toast(p ? "Plain view · facts first" : "Full experience");
    });
    nav.querySelector(".nav-menu-btn").addEventListener("click", openPalette);

    buildPalette();

    // toast layer
    if (!document.querySelector(".toast-layer")) document.body.appendChild(el("div", "toast-layer"));

    // cursor dot
    document.body.appendChild(el("span", "cursor-dot"));

    // scroll listeners
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // global keys
    window.addEventListener("keydown", function (e) {
      if ((e.key === "/" || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) && !isTyping(e.target)) {
        e.preventDefault(); openPalette();
      } else if (e.key === "Escape" && palette.classList.contains("open")) { closePalette(); }
    });

    updateSoundBtn();
  }

  function isTyping(t) { return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable); }

  function toggleSound() {
    var m = !KG.store.get("muted");
    if (!KG.store.get("audioUnlocked")) KG.audio.unlock();
    KG.audio.setMuted(m);
    KG.audio.play("toggle");
    updateSoundBtn();
    toast(m ? "Sound off" : "Sound on · warm");
  }
  function updateSoundBtn() {
    if (!soundBtn) return;
    var muted = KG.store.get("muted");
    soundBtn.textContent = muted ? "♪" : "♫";
    soundBtn.style.color = muted ? "" : "var(--indigo)";
    soundBtn.setAttribute("aria-pressed", muted ? "false" : "true");
  }
  function updateThemeBtn() {
    if (!themeBtn) return;
    var dark = KG.store.get("theme") === "dark";
    // glyph + label reflect the NEXT action so AT users get clear state feedback
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    themeBtn.setAttribute("title", dark ? "Light theme" : "Dark theme (CRED)");
  }

  function onScroll() {
    var h = document.documentElement;
    var max = (h.scrollHeight - h.clientHeight) || 1;
    var p = Math.min(100, (h.scrollTop || window.pageYOffset) / max * 100);
    if (progress) progress.style.width = p + "%";
    if (nav) nav.classList.toggle("scrolled", (h.scrollTop || window.pageYOffset) > 20);
  }

  function setActive(path) {
    if (!nav) return;
    nav.querySelectorAll(".links a").forEach(function (a) {
      var p = a.getAttribute("data-path");
      var on = path === p || (p !== "/" && path.indexOf(p) === 0);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  // ---------- command palette ----------
  function buildPalette() {
    palette = el("div", "palette");
    palette.setAttribute("role", "dialog"); palette.setAttribute("aria-modal", "true"); palette.setAttribute("aria-label", "Quick navigation");
    var box = el("div", "palette-box");
    paletteInput = el("input"); paletteInput.type = "text"; paletteInput.placeholder = "Jump to… (try “work”, “decay”, “contact”)";
    paletteInput.setAttribute("aria-label", "Search pages");
    paletteResults = el("div", "palette-results");
    box.appendChild(paletteInput); box.appendChild(paletteResults);
    var close = el("button", "icon-btn palette-close", "✕"); close.setAttribute("aria-label", "Close");
    close.addEventListener("click", closePalette);
    palette.appendChild(close); palette.appendChild(box);
    palette.addEventListener("click", function (e) { if (e.target === palette) closePalette(); });
    paletteInput.addEventListener("input", renderResults);
    paletteInput.addEventListener("keydown", paletteKeys);
    document.body.appendChild(palette);
    renderResults();
  }
  function paletteItems() {
    var items = KG.data.sitemap.slice();
    KG.data.projects.forEach(function (p) { items.push({ path: "/work/" + p.slug, label: p.title, desc: p.type }); });
    return items;
  }
  function renderResults() {
    var q = (paletteInput.value || "").toLowerCase().trim();
    var items = paletteItems().filter(function (it) {
      return !q || it.label.toLowerCase().indexOf(q) >= 0 || (it.desc || "").toLowerCase().indexOf(q) >= 0 || it.path.indexOf(q) >= 0;
    }).slice(0, 12);
    paletteResults.innerHTML = items.map(function (it, i) {
      return "<a href='#" + it.path + "'" + (i === 0 ? " class='active'" : "") + "><span>" + it.label + "</span>" +
        "<span class='k'>" + (it.desc || it.path) + "</span></a>";
    }).join("") || "<a class='active' style='pointer-events:none'><span>No matches</span></a>";
    paletteResults.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closePalette); });
  }
  function paletteKeys(e) {
    var items = paletteResults.querySelectorAll("a");
    var idx = -1; items.forEach(function (a, i) { if (a.classList.contains("active")) idx = i; });
    if (e.key === "ArrowDown") { e.preventDefault(); if (idx < items.length - 1) { items[idx] && items[idx].classList.remove("active"); items[idx + 1].classList.add("active"); items[idx + 1].scrollIntoView({ block: "nearest" }); } }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (idx > 0) { items[idx].classList.remove("active"); items[idx - 1].classList.add("active"); items[idx - 1].scrollIntoView({ block: "nearest" }); } }
    else if (e.key === "Enter") { e.preventDefault(); var a = items[idx < 0 ? 0 : idx]; if (a) { var href = a.getAttribute("href"); closePalette(); if (href) location.hash = href.slice(1); } }
  }
  var lastFocus = null;
  function openPalette() {
    lastFocus = document.activeElement;
    palette.classList.add("open"); KG.audio.play("open");
    var app = document.getElementById("app"); if (app) { app.setAttribute("aria-hidden", "true"); try { app.inert = true; } catch (e) {} }
    nav.setAttribute("aria-hidden", "true"); try { nav.inert = true; } catch (e) {}
    paletteInput.value = ""; renderResults();
    setTimeout(function () { paletteInput.focus(); }, 60);
  }
  function closePalette() {
    palette.classList.remove("open"); KG.audio.play("close");
    var app = document.getElementById("app"); if (app) { app.removeAttribute("aria-hidden"); try { app.inert = false; } catch (e) {} }
    nav.removeAttribute("aria-hidden"); try { nav.inert = false; } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // ---------- reveal-on-scroll ----------
  function reveal(scope) {
    var items = (scope || document).querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || KG.store.get("reducedMotion")) {
      items.forEach(function (i) { i.classList.add("in"); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (i, n) { i.style.transitionDelay = (Math.min(n, 8) * 55) + "ms"; io.observe(i); });
  }

  // ---------- toast ----------
  function toast(msg) {
    var layer = document.querySelector(".toast-layer"); if (!layer) return;
    var t = el("div", "toast", msg);
    layer.appendChild(t);
    setTimeout(function () { t.classList.add("out"); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320); }, 2200);
  }

  return { build: build, setActive: setActive, reveal: reveal, toast: toast, openPalette: openPalette };
})();
