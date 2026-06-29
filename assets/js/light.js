/* ===================================================================
   KG // LUMEN — LIVING LIGHT (§5, §29)
   Soft pointer spotlight, drifting aurora, cursor dot, tactile card tilt.
   Pure transform/opacity. Disabled on touch / reduced-motion (graceful).
   =================================================================== */
window.KG = window.KG || {};

KG.light = (function () {
  "use strict";

  var spot, dot, blobs = [], px = 0, py = 0, sx = 0, sy = 0, dx = 0, dy = 0;
  var enabled = true, touch = false, t = 0;

  function isTouch() { return window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches; }
  function reduced() { return KG.store.get("reducedMotion"); }

  function start() {
    spot = document.getElementById("spotlight");
    dot = document.querySelector(".cursor-dot");
    blobs = Array.prototype.slice.call(document.querySelectorAll("#aurora .blob"));
    touch = isTouch();
    px = py = sx = sy = dx = dy = (window.innerWidth / 2);
    py = sy = dy = window.innerHeight / 2;

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", function () { if (dot) dot.classList.add("big"); });
    window.addEventListener("pointerup", function () { if (dot) dot.classList.remove("big"); });

    // tactile card tilt (delegated)
    document.addEventListener("pointermove", cardTilt, { passive: true });
    document.addEventListener("pointerout", cardReset, true);

    if (dot && !touch && !reduced()) dot.classList.add("on");
    requestAnimationFrame(loop);
  }

  function onMove(e) {
    px = e.clientX; py = e.clientY;
    if (dot && !touch) {
      var hit = e.target && e.target.closest && e.target.closest("a,button,.card.lift,.chip,input,textarea,select");
      dot.classList.toggle("big", !!hit && !dot.classList.contains("pressing"));
    }
  }

  function cardTilt(e) {
    if (touch || reduced()) return;
    var card = e.target && e.target.closest ? e.target.closest(".card.lift") : null;
    if (!card) return;
    var r = card.getBoundingClientRect();
    var cx = (e.clientX - r.left) / r.width - 0.5;
    var cy = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = "translateY(-4px) perspective(900px) rotateX(" + (-cy * 4).toFixed(2) + "deg) rotateY(" + (cx * 4).toFixed(2) + "deg)";
  }
  function cardReset(e) {
    var card = e.target && e.target.closest ? e.target.closest(".card.lift") : null;
    if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) card.style.transform = "";
  }

  function loop() {
    requestAnimationFrame(loop);
    t += 0.005;
    if (reduced()) { if (spot) spot.style.opacity = "0"; return; }
    // spotlight eased follow
    sx += (px - sx) * 0.12; sy += (py - sy) * 0.12;
    if (spot) { spot.style.transform = "translate(" + sx + "px," + sy + "px)"; spot.style.opacity = ""; }
    // cursor dot tighter follow
    if (dot && !touch) { dx += (px - dx) * 0.35; dy += (py - dy) * 0.35; dot.style.transform = "translate(" + dx + "px," + dy + "px)"; }
    // aurora gentle drift + slight pointer parallax
    var ox = (px / window.innerWidth - 0.5), oy = (py / window.innerHeight - 0.5);
    for (var i = 0; i < blobs.length; i++) {
      var sgn = i % 2 ? 1 : -1;
      var bx = Math.sin(t * (0.6 + i * 0.2)) * 26 + ox * 30 * sgn;
      var by = Math.cos(t * (0.5 + i * 0.18)) * 26 + oy * 30 * sgn;
      blobs[i].style.transform = "translate(" + bx + "px," + by + "px)";
    }
  }

  function pointer() {
    return { x: (px / (window.innerWidth || 1)) * 2 - 1, y: (py / (window.innerHeight || 1)) * 2 - 1 };
  }

  return { start: start, pointer: pointer };
})();
