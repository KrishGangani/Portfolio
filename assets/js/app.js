/* ===================================================================
   KG // LUMEN — BOOTSTRAP
   Calm premium reveal → mount everything. Each step is guarded so one
   failure never breaks the page (recruiter clarity always survives).
   =================================================================== */
(function () {
  "use strict";

  function safe(label, fn) { try { fn(); } catch (e) { if (window.console) console.warn("[KG] " + label + ":", e && e.message); } }

  function boot() {
    // Living-Light background layers
    safe("aurora", function () {
      if (!document.getElementById("aurora")) {
        var a = document.createElement("div"); a.id = "aurora"; a.setAttribute("aria-hidden", "true");
        a.innerHTML = "<div class='blob b1'></div><div class='blob b2'></div><div class='blob b3'></div>";
        document.body.insertBefore(a, document.body.firstChild);
      }
      if (!document.getElementById("spotlight")) {
        var s = document.createElement("div"); s.id = "spotlight"; s.setAttribute("aria-hidden", "true");
        document.body.insertBefore(s, document.getElementById("app"));
      }
    });

    safe("audio-init", function () { KG.audio.init(); });
    safe("nav", function () { KG.ui.build(); });
    safe("footer", function () { KG.pages.buildFooter(); });
    safe("light", function () { KG.light.start(); });
    safe("delight", function () { if (KG.delight) KG.delight.init(); });

    // unlock audio context on first gesture (stays muted by default)
    function firstGesture() {
      safe("unlock", function () { KG.audio.unlock(); });
      window.removeEventListener("pointerdown", firstGesture);
      window.removeEventListener("keydown", firstGesture);
    }
    window.addEventListener("pointerdown", firstGesture);
    window.addEventListener("keydown", firstGesture);

    // soft warm hover sound on interactive elements (desktop, when unmuted)
    document.addEventListener("pointerover", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("a,button,.card.lift,.chip") : null;
      if (t) KG.audio.play("hover");
    });

    // calm intro reveal, then route
    safe("intro", function () { runIntro(function () { safe("router", function () { KG.router.start(); }); }); });

    // keep reduced-motion in sync with OS changes
    safe("mq", function () {
      if (window.matchMedia) {
        var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        var h = function () { KG.store.setReduced(mq.matches); };
        if (mq.addEventListener) mq.addEventListener("change", h); else if (mq.addListener) mq.addListener(h);
      }
    });
  }

  function runIntro(done) {
    var intro = document.createElement("div"); intro.className = "intro";
    intro.setAttribute("role", "status"); intro.setAttribute("aria-label", "Krish Gangani — Unreal Engine Game Developer. Loading.");
    intro.innerHTML = "<div class='sigil-wrap'><div class='mark'>KG <b>·</b> LUMEN</div>" +
      "<div class='tag'>Krish Gangani — Unreal Engine Game Developer</div>" +
      "<div class='bar'><i></i></div></div>";
    document.body.appendChild(intro);
    var bar = intro.querySelector(".bar i");
    var reduced = KG.store.get("reducedMotion");
    var dwell = reduced ? 350 : 1400;
    var t0 = performance.now();
    (function fill() {
      var p = Math.min(100, (performance.now() - t0) / dwell * 100);
      if (bar) bar.style.width = p + "%";
      if (p < 100) requestAnimationFrame(fill);
      else {
        intro.classList.add("gone");
        setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 800);
        done();
      }
    })();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
