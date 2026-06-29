/* ===================================================================
   KG // LUMEN — DELIGHT LAYER (§32)
   Calm, opt-out, never-clutter rewards. No game-HUD, no XP bars.
   A few discoverable "light" moments, persisted, announced by a quiet toast.
   =================================================================== */
window.KG = window.KG || {};

KG.delight = (function () {
  "use strict";

  var KEY = "kg.delight";
  var seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  var buf = [];

  function found() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function record(id, label) {
    var f = found(); if (f.indexOf(id) >= 0) return false;
    f.push(id); try { localStorage.setItem(KEY, JSON.stringify(f)); } catch (e) {}
    KG.audio.play("chime");
    KG.ui.toast("✦ " + label + "  ·  " + f.length + " found");
    return true;
  }

  function bloom() {
    if (KG.store.get("reducedMotion") || KG.store.get("plain")) return;
    var a = document.getElementById("aurora"); if (!a) return;
    a.style.transition = "opacity 1.2s ease, filter 1.2s ease";
    var prev = a.style.opacity || "";
    a.style.opacity = "1"; a.style.filter = "saturate(1.5)";
    setTimeout(function () { a.style.opacity = prev; a.style.filter = ""; }, 1400);
  }

  function init() {
    // Konami → "a little more light"
    window.addEventListener("keydown", function (e) {
      buf.push(e.key); if (buf.length > seq.length) buf.shift();
      if (buf.join(",").toLowerCase() === seq.join(",").toLowerCase()) {
        buf = []; bloom(); record("konami", "A little more light");
      }
    });
    // wordmark triple-tap → soft gold shimmer
    var t0 = 0, clicks = 0;
    document.addEventListener("click", function (e) {
      var wm = e.target.closest ? e.target.closest(".wordmark") : null;
      if (!wm) return;
      var now = (window.performance && performance.now) ? performance.now() : (t0 + 1);
      if (now - t0 > 600) clicks = 0;
      t0 = now; clicks++;
      if (clicks >= 3) { clicks = 0;
        if (!KG.store.get("reducedMotion")) { wm.style.transition = "color .4s"; wm.style.color = "var(--gold)"; setTimeout(function () { wm.style.color = ""; }, 700); }
        record("wordmark", "The mark, lit gold");
      }
    });
  }

  return { init: init, record: record, found: found };
})();
