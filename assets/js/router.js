/* ===================================================================
   KG // LUMEN — HASH ROUTER + SOFT SCENE TRANSITION (§31)
   Hash-based → runs on file:// and any static host, no reload.
   =================================================================== */
window.KG = window.KG || {};

KG.router = (function () {
  "use strict";

  var app, veil, current = "/", currentNode = null, started = false, metaDesc;

  function parse() {
    var h = location.hash || "#/";
    var path = h.replace(/^#/, "");
    if (path === "" ) return "/";
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    return path;
  }

  function ensureVeil() { if (veil) return; veil = document.createElement("div"); veil.className = "veil"; document.body.appendChild(veil); }
  function setMeta(name, val) {
    var m = document.querySelector('meta[name="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("name", name); document.head.appendChild(m); }
    m.setAttribute("content", val);
  }
  function setOg(prop, val) {
    var m = document.querySelector('meta[property="' + prop + '"]');
    if (m) m.setAttribute("content", val);
  }

  function announce(msg) {
    var r = document.getElementById("kg-live");
    if (!r) { r = document.createElement("div"); r.id = "kg-live"; r.setAttribute("aria-live", "polite"); r.setAttribute("role", "status");
      r.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"; document.body.appendChild(r); }
    r.textContent = ""; setTimeout(function () { r.textContent = msg; }, 60);
  }

  function cleanup() {
    if (currentNode && currentNode._timer) clearInterval(currentNode._timer);
    if (KG.scene3d) KG.scene3d.disposeAll(); // free WebGL contexts on route change
  }

  function swap(desc, path) {
    cleanup();
    app.innerHTML = "";
    app.appendChild(desc.node);
    currentNode = desc.node; current = path;
    document.documentElement.style.setProperty("--accent", desc.accent || "#5B5BD6");
    document.title = desc.title;
    setMeta("description", desc.desc);
    setOg("og:title", desc.title); setOg("og:description", desc.desc);
    var link = document.querySelector('link[rel="canonical"]'); if (link) link.setAttribute("href", "https://krishgangani.com/#" + path);
    // per-route structured data (§33)
    var ld = document.getElementById("kg-route-ld");
    if (desc.jsonld) {
      if (!ld) { ld = document.createElement("script"); ld.id = "kg-route-ld"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
      try { ld.textContent = JSON.stringify(desc.jsonld); } catch (e) {}
    } else if (ld) { ld.textContent = "{}"; }
    announce("Loaded: " + (desc.title || "page").split(" — ")[0]); // a11y live-region
    if (KG.ui) KG.ui.setActive(path);
    // a11y focus
    desc.node.setAttribute("tabindex", "-1");
    try { desc.node.focus({ preventScroll: true }); } catch (e) { try { desc.node.focus(); } catch (e2) {} }
    window.scrollTo(0, 0);
    if (desc.mount) { try { desc.mount(desc.node); } catch (e) { if (window.console) console.warn("[KG] mount:", e && e.message); } }
  }

  function render(path, skipAnim) {
    var desc = KG.pages.get(path);
    if (skipAnim || KG.store.get("reducedMotion")) { swap(desc, path); if (KG.store.get("reducedMotion") && veil) { /* no veil */ } return; }
    ensureVeil();
    veil.classList.remove("run"); void veil.offsetWidth; veil.classList.add("run");
    KG.audio.play("select");
    setTimeout(function () { swap(desc, path); }, 300);
    setTimeout(function () { veil.classList.remove("run"); }, 920);
  }

  function onHash() { render(parse(), false); }
  function go(path) { if (("#" + path) === (location.hash || "#/")) { render(path, false); } else { location.hash = "#" + path; } }

  function start() {
    if (started) return; started = true;
    app = document.getElementById("app");
    window.addEventListener("hashchange", onHash);
    render(parse(), true);
  }

  return { start: start, go: go, current: function () { return current; } };
})();
