/* ===================================================================
   KG // LUMEN — REAL WEBGL LAYER (§13–§15, §29)
   Vendored Three.js (local, lazy-loaded). Every surface is strictly
   feature-detected and guarded; if WebGL/three is unavailable or
   reduced-motion is on, callers keep their static/2D fallback — so the
   site is always error-free, offline, and double-click runnable.
   =================================================================== */
window.KG = window.KG || {};

KG.scene3d = (function () {
  "use strict";

  var URL = "assets/vendor/three.min.js";
  var loading = false, loaded = false, queue = [], handles = [];

  function webglOk() {
    if (KG.store.get("reducedMotion")) return false;
    if (window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches &&
        (navigator.deviceMemory && navigator.deviceMemory <= 3)) return false; // skip on weak phones
    try {
      var c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch (e) { return false; }
  }

  function ensure(cb) {
    if (loaded && window.THREE) { cb(true); return; }
    if (!webglOk()) { cb(false); return; }
    queue.push(cb);
    if (loading) return;
    loading = true;
    var s = document.createElement("script");
    s.src = URL; s.async = true;
    s.onload = function () { loaded = !!window.THREE; flush(); };
    s.onerror = function () { loaded = false; flush(); };
    document.head.appendChild(s);
  }
  function flush() { var q = queue.slice(); queue = []; q.forEach(function (cb) { try { cb(loaded && !!window.THREE); } catch (e) {} }); }

  // generic mount: builder(THREE, ctx) -> { update(t), dispose() }
  function mount(container, builder) {
    if (!container || !container.isConnected) return null; // bail if the page already navigated away
    var THREE = window.THREE;
    var fb = container.querySelector("[data-fallback3d]");
    var w = container.clientWidth || 360, h = container.clientHeight || 260;
    var renderer, scene, camera, obj, raf = null, io = null, visible = true, t0 = 0, alive = true, api = {};
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(w, h, false);
      if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%";
      renderer.domElement.setAttribute("aria-hidden", "true");
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
      camera.position.set(0, 0, 5);
      var built = builder(THREE, { scene: scene, camera: camera, renderer: renderer, w: w, h: h });
      obj = built;
      container.appendChild(renderer.domElement);
      if (fb) fb.style.display = "none"; // hide static fallback ONLY once 3D is live
    } catch (e) {
      try { if (renderer) renderer.dispose(); } catch (e2) {}
      return null; // caller keeps fallback
    }

    function resize() {
      var nw = container.clientWidth || w, nh = container.clientHeight || h;
      renderer.setSize(nw, nh, false); camera.aspect = nw / nh; camera.updateProjectionMatrix();
    }
    function loop(t) {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (!t0) t0 = t;
      try { if (obj && obj.update) obj.update((t - t0) / 1000, KG.light ? KG.light.pointer() : { x: 0, y: 0 }); renderer.render(scene, camera); }
      catch (e) { dispose(); }
    }
    function dispose() {
      if (!alive) return; alive = false;
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
      window.removeEventListener("resize", resize);
      try { if (obj && obj.dispose) obj.dispose(); } catch (e) {}
      try {
        scene.traverse(function (o) {
          if (o.geometry) o.geometry.dispose();
          if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }
        });
      } catch (e) {}
      try { renderer.dispose(); if (renderer.forceContextLoss) renderer.forceContextLoss(); } catch (e) {}
      if (renderer.domElement && renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      if (fb) fb.style.display = ""; // restore static fallback on teardown / render-loop error
      var ix = handles.indexOf(api); if (ix > -1) handles.splice(ix, 1);
    }

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0.05 });
      io.observe(container);
    }
    window.addEventListener("resize", resize, { passive: true });
    raf = requestAnimationFrame(loop);

    api.dispose = dispose; api.obj = function () { return obj; };
    handles.push(api);
    return api;
  }

  function softEnv(THREE, renderer) {
    // soft pastel studio environment for glass reflections
    try {
      var cv = document.createElement("canvas"); cv.width = 256; cv.height = 128;
      var g = cv.getContext("2d");
      var grad = g.createLinearGradient(0, 0, 0, 128);
      grad.addColorStop(0, "#ffffff"); grad.addColorStop(0.5, "#EBEBFB"); grad.addColorStop(1, "#F6C9B8");
      g.fillStyle = grad; g.fillRect(0, 0, 256, 128);
      var tex = new THREE.CanvasTexture(cv); tex.mapping = THREE.EquirectangularReflectionMapping;
      var pmrem = new THREE.PMREMGenerator(renderer); pmrem.compileEquirectangularShader();
      var env = pmrem.fromEquirectangular(tex).texture;
      tex.dispose(); pmrem.dispose();
      return env;
    } catch (e) { return null; }
  }

  // §14 — liquid-glass KG sigil (refracting torus-knot)
  function glassSigil(container) {
    ensure(function (ok) {
      if (!ok || !container) return;
      mount(container, function (THREE, c) {
        c.scene.environment = softEnv(THREE, c.renderer);
        var geo = new THREE.TorusKnotGeometry(1.05, 0.34, 160, 24);
        var mat = new THREE.MeshPhysicalMaterial({
          color: 0xE9E9FF, metalness: 0, roughness: 0.06, transmission: 1.0, thickness: 1.4,
          ior: 1.5, clearcoat: 1, clearcoatRoughness: 0.1, attenuationColor: new THREE.Color(0x9b8bf0), attenuationDistance: 3
        });
        var mesh = new THREE.Mesh(geo, mat); c.scene.add(mesh);
        var k1 = new THREE.PointLight(0x9b8bf0, 18, 20); k1.position.set(3, 2, 4); c.scene.add(k1);
        var k2 = new THREE.PointLight(0xf6c9b8, 12, 20); k2.position.set(-3, -1, 3); c.scene.add(k2);
        c.scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        c.camera.position.set(0, 0, 4.4);
        return {
          update: function (t, p) {
            mesh.rotation.y = t * 0.4 + (p ? p.x * 0.5 : 0);
            mesh.rotation.x = Math.sin(t * 0.3) * 0.25 + (p ? -p.y * 0.4 : 0);
          }
        };
      });
    });
  }

  // §15 — decay material orb (scrub clean→infected). CPU noise displacement, no GLSL.
  function decayOrb(container, getDecay) {
    var handle = { setDecay: function () {} };
    ensure(function (ok) {
      if (!ok || !container) return;
      var api = mount(container, function (THREE, c) {
        c.scene.environment = softEnv(THREE, c.renderer);
        var detail = 4; // ~2562 verts — CPU-displaced per frame; keeps 60fps headroom
        var geo = new THREE.IcosahedronGeometry(1.35, detail);
        var pos = geo.attributes.position;
        var base = new Float32Array(pos.array.length);
        base.set(pos.array);
        var mat = new THREE.MeshStandardMaterial({ color: 0xBFE6CF, roughness: 0.5, metalness: 0.05,
          emissive: new THREE.Color(0x2E9E6B), emissiveIntensity: 0 });
        var mesh = new THREE.Mesh(geo, mat); c.scene.add(mesh);
        c.scene.add(new THREE.AmbientLight(0xffffff, 0.7));
        var d1 = new THREE.DirectionalLight(0xffffff, 1.4); d1.position.set(2, 3, 4); c.scene.add(d1);
        var d2 = new THREE.PointLight(0x7cff3f, 6, 14); d2.position.set(-2, -1, 3); c.scene.add(d2);
        c.camera.position.set(0, 0, 4.2);
        var clean = new THREE.Color(0xCFE9D9), rot = new THREE.Color(0x4a5a2e);
        function noise(x, y, z) { // cheap value noise via trig hash
          return (Math.sin(x * 3.1 + y * 1.7) * Math.cos(z * 2.3 - x * 1.1) + Math.sin(y * 2.9 + z * 1.3)) * 0.5;
        }
        return {
          update: function (t) {
            var dv = 0; try { dv = getDecay ? getDecay() : 0; } catch (e) {}
            var amp = dv * 0.5;
            for (var i = 0; i < pos.count; i++) {
              var ix = i * 3, x = base[ix], y = base[ix + 1], z = base[ix + 2];
              var n = noise(x + t * 0.2, y, z);
              var k = 1 + amp * (0.5 + 0.5 * n);
              pos.array[ix] = x * k; pos.array[ix + 1] = y * k; pos.array[ix + 2] = z * k;
            }
            pos.needsUpdate = true; geo.computeVertexNormals();
            mat.color.copy(clean).lerp(rot, dv);
            mat.roughness = 0.5 + dv * 0.4;
            mat.emissiveIntensity = dv * 0.6;
            mesh.rotation.y = t * 0.3;
          }
        };
      });
      if (api) handle.setDecay = function () {}; // value pulled live via getDecay each frame
    });
    return handle;
  }

  // drag-to-rotate + idle pointer-parallax helper
  function dragRotate(el) {
    var s = { yaw: 0, pitch: 0, ty: 0, tp: 0, down: false, lx: 0, ly: 0 };
    function dn(e) { s.down = true; s.lx = e.clientX; s.ly = e.clientY; el.style.cursor = "grabbing"; }
    function mv(e) { if (!s.down) return; s.ty += (e.clientX - s.lx) * 0.008; s.tp += (e.clientY - s.ly) * 0.006; s.tp = Math.max(-0.6, Math.min(0.6, s.tp)); s.lx = e.clientX; s.ly = e.clientY; }
    function up() { s.down = false; el.style.cursor = "grab"; }
    el.addEventListener("pointerdown", dn); window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
    el.style.touchAction = "none"; el.style.cursor = "grab";
    return {
      tick: function (p) { if (!s.down && p) { s.ty += (p.x * 0.4 - s.ty) * 0.02; s.tp += (-p.y * 0.25 - s.tp) * 0.02; }
        s.yaw += (s.ty - s.yaw) * 0.1; s.pitch += (s.tp - s.pitch) * 0.1; return s; },
      dispose: function () { el.removeEventListener("pointerdown", dn); window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); }
    };
  }
  function srgb(THREE, tex) { try { if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace; else if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding; } catch (e) {} }

  // §13 — stylized interactive 3D avatar (portrait on a softly-curved, lit, drag-rotatable plane)
  function avatar(container, url) {
    ensure(function (ok) {
      if (!ok || !container) return;
      mount(container, function (THREE, c) {
        var grp = new THREE.Group(); c.scene.add(grp);
        var geo = new THREE.PlaneGeometry(2.4, 3.2, 36, 36);
        var pos = geo.attributes.position;
        for (var i = 0; i < pos.count; i++) { var x = pos.getX(i), y = pos.getY(i); pos.setZ(i, -(x * x) * 0.14 - (y * y) * 0.02); }
        pos.needsUpdate = true; geo.computeVertexNormals();
        var mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0.0 });
        var mesh = new THREE.Mesh(geo, mat); grp.add(mesh);
        try { new THREE.TextureLoader().load(url, function (tex) { srgb(THREE, tex); mat.map = tex; mat.needsUpdate = true; }, undefined, function () {}); } catch (e) {}
        c.scene.add(new THREE.AmbientLight(0xffffff, 0.85));
        var rim = new THREE.PointLight(0x9b8bf0, 14, 22); rim.position.set(-3, 2, 3); c.scene.add(rim);
        var key = new THREE.DirectionalLight(0xfff4e8, 0.8); key.position.set(2, 2, 5); c.scene.add(key);
        c.camera.position.set(0, 0, 5.2);
        var dr = dragRotate(c.renderer.domElement);
        return {
          update: function (t, p) { var s = dr.tick(p); grp.rotation.y = s.yaw; grp.rotation.x = s.pitch; grp.position.y = Math.sin(t * 0.8) * 0.04; },
          dispose: function () { dr.dispose(); }
        };
      });
    });
  }

  // §15 — per-project 3D dioramas
  function diorama(container, kind, accentHex) {
    ensure(function (ok) {
      if (!ok || !container) return;
      mount(container, function (THREE, c) {
        c.scene.environment = softEnv(THREE, c.renderer);
        var accent = new THREE.Color(accentHex || "#5B5BD6");
        var grp = new THREE.Group(); c.scene.add(grp);
        c.scene.add(new THREE.AmbientLight(0xffffff, 0.7));
        var d1 = new THREE.DirectionalLight(0xffffff, 1.15); d1.position.set(3, 5, 4); c.scene.add(d1);
        var d2 = new THREE.PointLight(accent.getHex(), 8, 18); d2.position.set(-3, 2, 3); c.scene.add(d2);
        var dr = dragRotate(c.renderer.domElement);
        var anim = null, fpsCam = false;
        c.camera.position.set(0, 1.6, 6); c.camera.lookAt(0, 0.4, 0);

        if (kind === "combat") {
          var disc = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.05, 48), new THREE.MeshStandardMaterial({ color: 0xeeeaf6, roughness: 0.9 }));
          disc.position.y = -0.6; grp.add(disc);
          [[3.0, 0xF4E6BE], [2.0, 0xF6C9B8], [1.1, accent.getHex()]].forEach(function (r) {
            var ring = new THREE.Mesh(new THREE.TorusGeometry(r[0], 0.04, 12, 64), new THREE.MeshStandardMaterial({ color: r[1], emissive: r[1], emissiveIntensity: 0.3, roughness: 0.5 }));
            ring.rotation.x = Math.PI / 2; ring.position.y = -0.57; grp.add(ring);
          });
          var enemy = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.7, 8, 16), new THREE.MeshStandardMaterial({ color: 0xE0A85B, roughness: 0.4, metalness: 0.1 }));
          enemy.position.y = 0; grp.add(enemy);
          var player = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), new THREE.MeshStandardMaterial({ color: accent.getHex(), emissive: accent.getHex(), emissiveIntensity: 0.4 }));
          grp.add(player);
          anim = function (t) { player.position.set(Math.cos(t * 0.7) * 2.2, -0.2, Math.sin(t * 0.7) * 2.2); };
        } else if (kind === "fps") {
          fpsCam = true;
          var room = new THREE.Mesh(new THREE.BoxGeometry(12, 7, 12), new THREE.MeshStandardMaterial({ color: 0x20202c, side: THREE.BackSide, roughness: 1 }));
          c.scene.add(room);
          for (var k = 0; k < 5; k++) { var pil = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5, 0.4), new THREE.MeshStandardMaterial({ color: 0x2c2c3a, roughness: 0.9 }));
            pil.position.set(-4 + k * 2, 0, -4); grp.add(pil); }
          var lamp = new THREE.PointLight(accent.getHex(), 10, 16); lamp.position.set(0, 2.5, 0); grp.add(lamp);
          var gun = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 1.4), new THREE.MeshStandardMaterial({ color: 0x16151a, roughness: 0.6 }));
          c.scene.add(gun);
          anim = function (t, p) { var bob = Math.sin(t * 4) * 0.06; c.camera.position.set(0 + (p ? p.x * 0.3 : 0), 0.3 + bob, 3.2);
            c.camera.lookAt((p ? p.x * 2 : 0), 0.2 + (p ? -p.y : 0), -4);
            gun.position.copy(c.camera.position); gun.position.y -= 0.35; gun.quaternion.copy(c.camera.quaternion); gun.translateZ(-1.1); };
        } else if (kind === "cover") {
          var ground = new THREE.Mesh(new THREE.BoxGeometry(8, 0.1, 6), new THREE.MeshStandardMaterial({ color: 0xeeeaf6, roughness: 0.95 }));
          ground.position.y = -1.1; grp.add(ground);
          var wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.4, 4), new THREE.MeshStandardMaterial({ color: accent.getHex(), roughness: 0.6, metalness: 0.05 }));
          wall.position.set(-1, 0.1, 0); grp.add(wall);
          var ch = new THREE.Group(); grp.add(ch);
          var body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.9, 8, 16), new THREE.MeshStandardMaterial({ color: 0x46454e, roughness: 0.5 }));
          ch.add(body);
          var hand = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), new THREE.MeshStandardMaterial({ color: 0xF6C9B8, roughness: 0.5 }));
          hand.position.set(-0.55, 0.2, 0); ch.add(hand);
          anim = function (t) { ch.position.set(-0.45, -0.2, Math.sin(t * 0.5) * 1.4); ch.rotation.z = 0.18; body.rotation.x = Math.sin(t * 1.6) * 0.02; };
        } else { // porsche / showcase — reflective material & lighting study on a turntable
          var plate = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.12, 48), new THREE.MeshStandardMaterial({ color: 0xf2eef8, roughness: 0.2, metalness: 0.4 }));
          plate.position.y = -0.9; grp.add(plate);
          var body2 = new THREE.Mesh(new THREE.SphereGeometry(1.1, 48, 32), new THREE.MeshStandardMaterial({ color: accent.getHex(), roughness: 0.12, metalness: 1.0 }));
          body2.scale.set(1.7, 0.7, 1.0); body2.position.y = -0.1; grp.add(body2);
          var glass = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, roughness: 0.05, ior: 1.45, thickness: 1 }));
          glass.scale.set(1.2, 0.7, 0.9); glass.position.set(0, 0.35, 0); grp.add(glass);
          var spot = new THREE.SpotLight(0xffffff, 30, 20, 0.6, 0.5); spot.position.set(0, 6, 2); grp.add(spot);
          anim = function (t) { grp.rotation.y = t * 0.4; };
        }

        return {
          update: function (t, p) {
            if (!fpsCam) { var s = dr.tick(p); grp.rotation.y = (anim && kind === "porsche" ? grp.rotation.y : s.yaw); grp.rotation.x = s.pitch; }
            if (anim) anim(t, p);
          },
          dispose: function () { dr.dispose(); }
        };
      });
    });
  }

  function disposeAll() { queue = []; handles.slice().forEach(function (h) { try { h.dispose(); } catch (e) {} }); handles = []; }

  return { ensure: ensure, webglOk: webglOk, glassSigil: glassSigil, decayOrb: decayOrb, avatar: avatar, diorama: diorama, disposeAll: disposeAll };
})();
