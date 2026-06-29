/* ===================================================================
   KG // LUMEN — STORE (theme, sound, motion, plain-view persistence)
   =================================================================== */
window.KG = window.KG || {};

KG.store = (function () {
  "use strict";

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // theme: default soft-light (brand default), but honor saved choice
  var prefersDark = false;
  try { prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) {}
  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var state = {
    theme: lsGet("kg.theme", "light"),          // light default per brand
    muted: lsGet("kg.sound", "off") !== "on",   // muted by default
    volume: parseFloat(lsGet("kg.vol", "0.6")),
    reducedMotion: lsGet("kg.motion", reduced ? "on" : "off") === "on",
    plain: lsGet("kg.plain", "off") === "on",
    audioUnlocked: false
  };

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", state.theme === "dark" ? "#0F0F14" : "#F7F5F2");
  }
  function applyFlags() {
    document.documentElement.classList.toggle("reduced", state.reducedMotion);
    document.documentElement.classList.toggle("plain", state.plain);
  }

  function get(k) { return k === undefined ? state : state[k]; }

  function setTheme(t) {
    var apply = function () { state.theme = t; lsSet("kg.theme", t); applyTheme(); };
    // smooth ~400ms cross-fade where supported; instant + body transition elsewhere
    if (document.startViewTransition && !state.reducedMotion) { try { document.startViewTransition(apply); } catch (e) { apply(); } }
    else apply();
  }
  function toggleTheme() { setTheme(state.theme === "light" ? "dark" : "light"); return state.theme; }
  function setMuted(m) { state.muted = m; lsSet("kg.sound", m ? "off" : "on"); }
  function setVolume(v) { state.volume = v; lsSet("kg.vol", String(v)); }
  function setReduced(r) { state.reducedMotion = r; lsSet("kg.motion", r ? "on" : "off"); applyFlags(); }
  function setPlain(p) { state.plain = p; lsSet("kg.plain", p ? "on" : "off"); applyFlags(); }
  function set(k, v) { state[k] = v; }

  // cross-tab sync: follow theme changes made in another tab
  try {
    window.addEventListener("storage", function (e) {
      if (e.key === "kg.theme" && e.newValue && e.newValue !== state.theme) { state.theme = e.newValue; applyTheme(); }
    });
  } catch (e) {}

  // apply on load
  applyTheme();
  applyFlags();

  return {
    get: get, set: set, setTheme: setTheme, toggleTheme: toggleTheme,
    setMuted: setMuted, setVolume: setVolume, setReduced: setReduced, setPlain: setPlain
  };
})();
