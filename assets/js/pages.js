/* ===================================================================
   KG // LUMEN — PAGE RENDERERS (§11–§27)
   Each page returns { title, desc, accent, node, mount }.
   =================================================================== */
window.KG = window.KG || {};

KG.pages = (function () {
  "use strict";

  var D = function () { return KG.data; };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function node(html) { var s = document.createElement("section"); s.className = "page"; s.innerHTML = html; return s; }
  function chips(arr) { return arr.map(function (t) { return "<span class='chip'>" + esc(t) + "</span>"; }).join(""); }
  function head(eyebrow, title, lead) {
    return "<div class='sec-head reveal'><span class='eyebrow'>" + esc(eyebrow) + "</span><h1>" + esc(title) + "</h1>" +
      (lead ? "<p class='lead'>" + esc(lead) + "</p>" : "") + "</div>";
  }
  function pageTitle(s) { return s + " — Krish Gangani · Unreal Engine Game Developer"; }

  /* ---------------- shared footer (persistent) ---------------- */
  function buildFooter() {
    if (document.getElementById("kg-footer")) return;
    var c = D().contact;
    var f = document.createElement("footer"); f.className = "footer"; f.id = "kg-footer";
    f.innerHTML =
      "<div class='footer-grid'>" +
        "<div><div class='big'>Let's build something real.</div>" +
          "<p class='muted' style='margin-top:10px'>Open to junior / trainee gameplay-programmer roles & collaboration. Reply within 24h.</p>" +
          "<a class='btn primary' href='#/contact' style='margin-top:16px'>Start a conversation →</a></div>" +
        "<div><h4>Explore</h4>" +
          "<a href='#/work'>Work</a><a href='#/about'>About</a><a href='#/skills'>Skills</a>" +
          "<a href='#/resume'>Résumé</a><a href='#/blog'>Devlog</a><a href='#/sitemap'>Sitemap</a></div>" +
        "<div><h4>Reach</h4>" +
          "<a href='mailto:" + c.email + "'>" + c.email + "</a>" +
          "<a href='tel:" + c.phoneTel + "'>" + c.phone + "</a>" +
          "<a href='" + c.linkedin + "' target='_blank' rel='noopener'>LinkedIn " + c.linkedinShort + "</a>" +
          "<a href='" + c.github + "' target='_blank' rel='noopener'>GitHub " + c.githubShort + "</a></div>" +
      "</div>" +
      "<p class='muted mono' style='margin-top:32px;font-size:var(--fs-label)'>KG · LUMEN — Krish Gangani · Unreal Engine Game Developer · Surat, India · Real-time, softly lit.</p>";
    document.body.appendChild(f);
  }

  function videoMedia(p) {
    if (!p.hasVideo) {
      return "<div class='poster'><span class='glyph'>" + p.glyph + "</span></div>";
    }
    // poster image shows instantly; webm/mp4 sources stream in lazily on view
    return "<video class='lazy-video' muted loop playsinline preload='none' poster='" + (p.poster || "") + "' aria-label='" + esc(p.title) + " footage'>" +
      "<source data-webm='" + (p.webm || "") + "' type='video/webm'>" +
      "<source data-mp4='" + p.video + "' type='video/mp4'>" +
      "</video>" +
      "<div class='poster' data-fallback><span class='glyph'>" + p.glyph + "</span></div>";
  }
  function mountVideo(root, p) {
    var v = root.querySelector(".lazy-video"); if (!v || !p.hasVideo) return;
    var poster = v.parentNode.querySelector("[data-fallback]");
    if (poster && p.poster) poster.style.display = "none"; // real poster attr covers it
    if (KG.store.get("reducedMotion")) { return; } // keep poster still on reduced motion
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) {
          if (!v.dataset.loaded) {
            v.dataset.loaded = "1";
            v.querySelectorAll("source").forEach(function (s) {
              if (s.getAttribute("data-webm")) s.src = s.getAttribute("data-webm");
              else if (s.getAttribute("data-mp4")) s.src = s.getAttribute("data-mp4");
            });
            v.addEventListener("error", function () { if (poster && !p.poster) poster.style.display = ""; });
            try { v.load(); } catch (er) {}
          }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else { try { v.pause(); } catch (er) {} }
      });
    }, { threshold: 0.35 });
    io.observe(v);
  }

  /* ================= HOME (§12) ================= */
  function home() {
    var p = D().profile, c = D().contact;
    var html =
      "<div class='hero'>" +
        "<div class='hero-copy'>" +
          "<span class='eyebrow reveal'>" + esc(p.name) + " · " + esc(p.atelier) + "</span>" +
          "<h1 class='reveal'>I build the <span class='grad'>systems</span> games are made of.</h1>" +
          "<div class='role reveal'>" + esc(p.role) + " — Gameplay Systems (C++ &amp; Blueprint)</div>" +
          "<div class='sub reveal'>Surat, India · self-taught · real-time</div>" +
          "<div class='rotor reveal'><span class='c'>—</span> <span class='rotor-line'></span></div>" +
          "<div class='cta-row reveal'>" +
            "<a class='btn primary lg' href='#/work'>View work</a>" +
            "<a class='btn lg' href='#/contact'>Let's build →</a>" +
            "<a class='btn ghost' href='" + p.resume + "' download>Download résumé</a>" +
          "</div>" +
          "<div class='hero-meta reveal'>" +
            "<div class='m'>Role<b>UE5 Gameplay Dev</b></div>" +
            "<div class='m'>Location<b>Surat, India</b></div>" +
            "<div class='m'>Stack<b>C++ · Blueprint</b></div>" +
            "<div class='m'>Status<b>Open to work</b></div>" +
          "</div>" +
        "</div>" +
        "<div class='hero-stage reveal'>" +
          "<img src='" + p.portrait + "' alt='Krish Gangani — Unreal Engine Game Developer' data-fallback3d width='800' height='1000' decoding='async'/>" +
          "<div class='frame-label'>KG · LUMEN — rendered live · drag to rotate</div>" +
        "</div>" +
      "</div>" +
      "<div class='statline reveal'>" +
        "<div class='stat'><div class='n'>5</div><div class='l'>UE5 systems shipped</div></div>" +
        "<div class='stat'><div class='n'>3</div><div class='l'>core gameplay prototypes</div></div>" +
        "<div class='stat'><div class='n'>C++</div><div class='l'>+ Blueprint gameplay</div></div>" +
        "<div class='stat'><div class='n'>2mo</div><div class='l'>all-in, improving daily</div></div>" +
      "</div>" +
      "<div class='sec-head reveal' style='margin-top:var(--s-10)'><span class='eyebrow'>Selected work</span><h2>Five real-time systems, lit like objects.</h2></div>" +
      "<div class='work-grid'>" + D().projects.slice(0, 4).map(workCard).join("") + "</div>" +
      "<div class='reveal center' style='margin-top:var(--s-6)'><a class='btn' href='#/work'>All work →</a></div>";
    function mount(root) {
      KG.ui.reveal(root);
      var line = root.querySelector(".rotor-line"); var tl = D().taglines, i = 0;
      if (line) { line.textContent = tl[0];
        if (!KG.store.get("reducedMotion")) root._timer = setInterval(function () { i = (i + 1) % tl.length; line.textContent = tl[i]; KG.audio.play("move"); }, 3600); }
      root.querySelectorAll(".work-card").forEach(function (cardEl) { var pr = D().project(cardEl.getAttribute("data-slug")); if (pr) mountVideo(cardEl, pr); });
      if (KG.scene3d) KG.scene3d.avatar(root.querySelector(".hero-stage"), p.portrait);
    }
    var jsonld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: D().faq.map(function (f) {
      return { "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } }; }) };
    return { title: "Krish Gangani — Unreal Engine Game Developer", desc: "Unreal Engine 5 gameplay developer (C++ & Blueprint). Modular combat, FPS horror, procedural decay & soft-cover systems. Surat, India.", accent: "#5B5BD6", node: node(html), jsonld: jsonld, mount: mount };
  }

  function workCard(p, i) {
    var feature = p.flagship;
    return "<a class='card lift work-card" + (feature ? " feature" : "") + "' data-slug='" + p.slug + "' data-tech='" + esc(p.tech.join(",")) + "' href='#/work/" + p.slug + "' " +
      "style='--accent:" + p.accent + ";--accent-soft:" + p.accentSoft + ";--accent-ink:" + p.accentInk + "' " +
      "aria-label='" + esc(p.title) + " — " + esc(p.type) + "'>" +
      "<div class='media'>" + videoMedia(p) + "</div>" +
      "<div class='body'><h3>" + esc(p.title) + "</h3><p class='one'>" + esc(p.one) + "</p>" +
        "<div class='row'><span class='pill-status'><span class='dot'></span>" + esc(p.status) + "</span>" +
        "<span class='arrow'>→</span></div></div></a>";
  }

  /* ================= WORK INDEX (§19) ================= */
  function work() {
    var tags = [], seen = {};
    D().projects.forEach(function (p) { p.tech.forEach(function (t) { if (!seen[t]) { seen[t] = 1; tags.push(t); } }); });
    var controls = "<div class='work-controls reveal' role='group' aria-label='Filter projects by tech'>" +
      "<button class='chip' data-tag='all' aria-pressed='true'>All</button>" +
      tags.map(function (t) { return "<button class='chip' data-tag='" + esc(t) + "' aria-pressed='false'>" + esc(t) + "</button>"; }).join("") +
      "<span class='count mono' aria-live='polite'>" + D().projects.length + " projects</span></div>";
    var html = head("Selected work", "The work.", "Five real UE5 systems I designed and built from scratch — presented like museum-lit objects. Combat is the flagship.") +
      controls + "<div class='work-grid'>" + D().projects.map(workCard).join("") + "</div>";
    function mount(root) {
      KG.ui.reveal(root);
      root.querySelectorAll(".work-card").forEach(function (cardEl) { var p = D().project(cardEl.getAttribute("data-slug")); if (p) mountVideo(cardEl, p); });
      var count = root.querySelector(".work-controls .count");
      root.querySelectorAll(".work-controls .chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          var tag = chip.getAttribute("data-tag");
          root.querySelectorAll(".work-controls .chip").forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
          KG.audio.play("tap");
          var shown = 0;
          root.querySelectorAll(".work-card").forEach(function (card) {
            var techs = (card.getAttribute("data-tech") || "").split(",");
            var ok = tag === "all" || techs.indexOf(tag) >= 0;
            card.style.display = ok ? "" : "none"; if (ok) shown++;
          });
          count.textContent = shown + " project" + (shown === 1 ? "" : "s");
        });
      });
    }
    return { title: pageTitle("Work"), desc: "Five UE5 gameplay prototypes by Krish Gangani: Action RPG combat, FPS horror, procedural decay, soft cover, cinematic render.", accent: "#5B5BD6", node: node(html), mount: mount };
  }

  /* ================= PROJECT DETAIL (§20) ================= */
  function project(slug) {
    var p = D().project(slug); if (!p) return notFound();
    var ix = D().projects.indexOf(p);
    var prev = D().projects[(ix - 1 + D().projects.length) % D().projects.length];
    var next = D().projects[(ix + 1) % D().projects.length];
    var objs = p.objectives.map(function (o) {
      if (typeof o === "object") return "<li class='locked'>" + esc(o.text) + " <span class='mono muted' style='font-size:var(--fs-label)'>· planned</span></li>";
      return "<li>" + esc(o) + "</li>";
    }).join("");
    var sys = p.systems.map(function (s) { return "<div class='card f'><h4>" + esc(s[0]) + "</h4><p>" + esc(s[1]) + "</p></div>"; }).join("");
    var uc = p.useCases.length ? "<div class='proj-section reveal'><h2>Where it fits</h2><div class='chip-row'>" + chips(p.useCases) + "</div></div>" : "";
    var infection = p.infection ? "<div class='infection reveal'><span class='mono muted'>PRISTINE</span><input type='range' min='0' max='100' value='0' aria-label='Decay amount'/><span class='mono muted'>INFECTED</span><span class='mono dv' style='color:var(--ink)'>0%</span></div>" : "";
    var kindMap = { combat: "combat", "fps-horror": "fps", "soft-cover": "cover", porsche: "porsche", decay: "decay" };
    var kind = kindMap[p.slug];
    var has3d = !!(KG.scene3d && KG.scene3d.webglOk() && kind);
    var toggle = has3d ? "<div class='media-toggle reveal' role='group' aria-label='Media view mode'>" +
      "<button type='button' data-mode='capture' aria-pressed='true'>Capture</button>" +
      "<button type='button' data-mode='3d' aria-pressed='false'>Explore in 3D ↺</button></div>" : "";

    var html =
      "<a class='btn ghost reveal' href='#/work' style='margin-bottom:var(--s-5)'>← All work</a>" +
      "<div class='proj-hero'>" +
        "<div class='media reveal'>" + videoMedia(p) +
          (p.hasVideo ? "<div class='vctl'><button class='btn vplay'>Pause</button><button class='btn vrestart'>Restart</button></div>" : "") +
          "<div class='diorama-stage' hidden></div>" + "</div>" +
        "<div class='reveal'>" +
          "<span class='eyebrow'>" + esc(p.codename) + " · " + esc(p.type) + "</span>" +
          "<h1>" + esc(p.title) + "</h1>" +
          "<span class='pill-status'><span class='dot'></span>" + esc(p.status) + "</span>" +
          "<p class='lead' style='margin-top:14px'>" + esc(p.one) + "</p>" +
          "<div class='chip-row' style='margin-top:14px'>" + chips(p.tech) + "</div>" +
          toggle + infection +
        "</div>" +
      "</div>" +
      "<div class='proj-body'>" +
        "<div class='proj-section reveal'><h2>The brief</h2><p class='measure'>" + esc(p.briefing) + "</p></div>" +
        "<div class='proj-section reveal'><h2>What it proves</h2><ul class='obj-list'>" + objs + "</ul></div>" +
        "<div class='proj-section reveal'><h2>Systems</h2><div class='feature-grid'>" + sys + "</div></div>" +
        uc +
        "<div class='proj-section reveal'><div class='card' style='border-left:3px solid var(--accent)'><span class='eyebrow'>Result</span><p style='color:var(--ink);font-size:1.1rem;margin-top:6px'>" + esc(p.result) + "</p></div></div>" +
      "</div>" +
      "<div class='proj-nav'>" +
        "<a class='btn' href='#/work/" + prev.slug + "'>← " + esc(prev.title) + "</a>" +
        "<a class='btn primary' href='#/contact'>Hire Krish →</a>" +
        "<a class='btn' href='#/work/" + next.slug + "'>" + esc(next.title) + " →</a>" +
      "</div>";

    function mount(root) {
      root.style.setProperty("--accent", p.accent);
      root.style.setProperty("--accent-soft", p.accentSoft);
      root.style.setProperty("--accent-ink", p.accentInk);
      KG.ui.reveal(root);
      mountVideo(root, p);
      var decayVal = 0, dioramaActive = false;
      var v = root.querySelector(".lazy-video");
      var dv = root.querySelector(".infection .dv");
      var inf = root.querySelector(".infection input");
      if (v) {
        var pb = root.querySelector(".vplay"), rs = root.querySelector(".vrestart");
        if (pb) pb.addEventListener("click", function () { if (v.paused) { v.play(); pb.textContent = "Pause"; } else { v.pause(); pb.textContent = "Play"; } KG.audio.play("tap"); });
        if (rs) rs.addEventListener("click", function () { v.currentTime = 0; v.play(); KG.audio.play("tap"); });
      }
      if (inf) {
        inf.addEventListener("input", function () {
          decayVal = inf.value / 100; if (dv) dv.textContent = inf.value + "%";
          if (!dioramaActive && v && v.dataset.loaded && v.duration) { v.pause(); v.currentTime = decayVal * v.duration; if (v && root.querySelector(".vplay")) root.querySelector(".vplay").textContent = "Play"; }
        });
      }
      // Capture ↔ 3D diorama toggle (only present when WebGL is available)
      var stage = root.querySelector(".diorama-stage");
      root.querySelectorAll(".media-toggle button").forEach(function (b) {
        b.addEventListener("click", function () {
          var mode = b.getAttribute("data-mode");
          root.querySelectorAll(".media-toggle button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          KG.audio.play("toggle");
          var vctl = root.querySelector(".vctl");
          if (mode === "3d") {
            dioramaActive = true;
            if (v) v.style.display = "none"; if (vctl) vctl.style.display = "none";
            if (stage) { stage.hidden = false;
              if (kind === "decay") KG.scene3d.decayOrb(stage, function () { return decayVal; });
              else KG.scene3d.diorama(stage, kind, p.accent); }
          } else {
            dioramaActive = false;
            KG.scene3d.disposeAll();
            if (stage) stage.hidden = true;
            if (v) { v.style.display = ""; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
            if (vctl) vctl.style.display = "";
          }
        });
      });
    }
    var jsonld = [
      { "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.one, about: p.type,
        keywords: p.tech.join(", "), creator: { "@type": "Person", name: "Krish Gangani" },
        video: p.hasVideo ? { "@type": "VideoObject", name: p.title + " — footage", description: p.one, thumbnailUrl: p.poster, contentUrl: p.video, uploadDate: "2026-01-01" } : undefined },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Work", item: "#/work" },
        { "@type": "ListItem", position: 2, name: p.title, item: "#/work/" + p.slug } ] }
    ];
    return { title: pageTitle(p.title), desc: p.one, accent: p.accent, node: node(html), jsonld: jsonld, mount: mount };
  }

  /* ================= ABOUT (§16) ================= */
  function about() {
    var p = D().profile;
    var vitals = [["Name", p.name], ["Role", p.role], ["Location", p.location], ["Education", p.education],
      ["Languages", p.languages], ["Status", "Open to work · replies in 24h"]];
    var html = head("The developer", "About Krish.", "") +
      "<div class='about-grid'>" +
        "<div class='reveal'><div class='about-portrait'><img src='" + p.portrait + "' alt='Krish Gangani portrait' data-fallback3d width='800' height='1000' decoding='async'/></div></div>" +
        "<div class='reveal'>" +
          "<p class='lead'>I build the systems other people get to play. About two months ago I made a deliberate choice: stop dabbling and go all-in on professional game development.</p>" +
          "<p class='measure' style='margin-top:14px'>Since then I've improved every single day — project by project, problem by problem. In that first sprint I prototyped a modular Action RPG combat system, an FPS horror prototype, and a real-time procedural decay material system entirely from scratch. I learned UE5 and C++ the hard way, on purpose, because that's the way that sticks. I'm just getting started — and I'm ready to bring that momentum to a professional game-dev team.</p>" +
          "<div class='pull'>“I build the systems other people get to play.”</div>" +
          "<div class='vitals'>" + vitals.map(function (v) { return "<div class='v'><span class='k'>" + esc(v[0]) + "</span><span>" + esc(v[1]) + "</span></div>"; }).join("") + "</div>" +
          "<h3 style='margin:var(--s-5) 0 var(--s-3)'>What I'm proud of</h3>" +
          "<ul class='obj-list'>" + p.achievements.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" +
          "<div class='cta-row' style='display:flex;gap:12px;margin-top:var(--s-5)'><a class='btn primary' href='#/contact'>Let's build →</a><a class='btn' href='#/resume'>Résumé</a></div>" +
        "</div>" +
      "</div>";
    return { title: pageTitle("About"), desc: "Self-directed UE5 developer building gameplay systems in C++ and Blueprint. B.E. IT, SSASIT Surat.", accent: "#5B5BD6", node: node(html),
      jsonld: { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: "Krish Gangani", alternateName: "Gangani Krish Prakashbhai", jobTitle: "Unreal Engine Game Developer", address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" } } },
      mount: function (r) { KG.ui.reveal(r); if (KG.scene3d) KG.scene3d.avatar(r.querySelector(".about-portrait"), p.portrait); } };
  }

  /* ================= SKILLS (§18) ================= */
  function skills() {
    var branches = D().skills.map(function (b) {
      var nodes = b.nodes.map(function (n) {
        return "<div class='card skill-node' style='--accent:" + b.accent + "'><div class='top'><span class='name'>" + esc(n.name) + "</span></div>" +
          "<span class='tier-chip' style='--c:" + b.accent + "'>" + esc(n.tier) + "</span><div class='honest'>" + esc(n.honest) + "</div></div>";
      }).join("");
      return "<div class='branch reveal'><h3><span class='dot' style='background:" + b.accent + "'></span>" + esc(b.branch) + "</h3><div class='skill-nodes'>" + nodes + "</div></div>";
    }).join("");
    var html = head("Engine proficiencies", "Skills.", "Honest, project-proven proficiencies — two months in, allocated by shipping, not by watching.") +
      "<div class='skill-branches'>" + branches + "</div>" +
      "<p class='muted measure' style='margin-top:var(--s-6);font-style:italic'>Honest framing: every skill here maps to something I actually shipped. Two months in, and the depth grows with each project — never an inflated number.</p>";
    function mount(root) { KG.ui.reveal(root); }
    return { title: pageTitle("Skills"), desc: "Unreal Engine 5, C++, Blueprints, procedural materials, IK animation, Git — honest proficiencies.", accent: "#5B5BD6", node: node(html), mount: mount };
  }

  /* ================= RESUME / DATA VAULT (§17) ================= */
  function resume() {
    var p = D().profile, c = D().contact;
    var html = head("Full dossier · PDF", "Résumé.", "") +
      "<div class='resume-grid'>" +
        "<div class='card reveal'>" +
          "<h3>" + esc(p.name) + "</h3><p class='muted'>" + esc(p.role) + " · " + esc(p.location) + "</p>" +
          "<p class='mono muted' style='font-size:var(--fs-label);margin:12px 0'>UE5 · C++ · BLUEPRINT · 5 SYSTEMS · OPEN TO WORK</p>" +
          "<div class='resume-actions'>" +
            "<a class='btn primary' href='" + p.resume + "' download>Download PDF ↓</a>" +
            "<a class='btn' href='" + p.resume + "' target='_blank' rel='noopener'>Open in new tab ↗</a>" +
            "<button class='btn copy' data-copy='" + c.email + "'>Copy email</button>" +
            "<button class='btn copy' data-copy='" + c.phone + "'>Copy phone</button>" +
            "<a class='btn ghost' href='#/contact'>Send a message →</a>" +
          "</div>" +
        "</div>" +
        "<div class='reveal'><iframe title='Krish Gangani résumé' src='" + p.resume + "#view=FitH' loading='lazy'></iframe></div>" +
      "</div>";
    function mount(root) {
      KG.ui.reveal(root);
      root.querySelectorAll(".copy").forEach(function (b) { b.addEventListener("click", function () { copy(b.getAttribute("data-copy")); var t = b.textContent; b.textContent = "Copied ✓"; KG.audio.play("confirm"); KG.ui.toast("Copied to clipboard"); setTimeout(function () { b.textContent = t; }, 1400); }); });
    }
    return { title: pageTitle("Résumé"), desc: "View and download Krish Gangani's résumé — UE5 / C++ gameplay developer.", accent: "#C8A86B", node: node(html), mount: mount };
  }

  /* ================= PROCESS (§22) ================= */
  function process() {
    var steps = [
      ["Reuse before features", "I design the architecture first — a Generic Enemy Class, a reusable Animation BP — so new content is parameters, not rewrites."],
      ["Build the system games need", "I pick real gameplay systems (combat, cover, decay) and build them until they work, not toy demos."],
      ["Real-time, always", "Everything is rendered live and tuned for performance — proving the craft, not faking it."],
      ["Improve daily", "Project by project, problem by problem. The friction is the point; the hard way sticks."]
    ];
    var html = head("How I build", "Process.", "Four principles behind every system on this site.") +
      "<div class='grid-2'>" + steps.map(function (s, i) { return "<div class='card lift reveal'><span class='eyebrow'>0" + (i + 1) + "</span><h3 style='margin:6px 0'>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div>"; }).join("") + "</div>";
    return { title: pageTitle("Process"), desc: "Krish Gangani's approach to building real-time gameplay systems.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= JOURNEY (§23) ================= */
  function journey() {
    var nodes = D().journey.map(function (j) {
      var inner = "<div class='when'>" + esc(j.when) + "</div><h4>" + esc(j.title) + "</h4><p>" + esc(j.body) + "</p>" +
        (j.link ? "<a class='btn ghost' href='#" + j.link + "' style='margin-top:8px'>View →</a>" : "");
      return "<div class='tl-node reveal" + (j.active ? " active" : "") + "'>" + inner + "</div>";
    }).join("");
    var html = head("The timeline", "Journey.", "From an IT degree to shipping real-time systems — in about two months.") +
      "<div class='timeline'>" + nodes + "</div>";
    return { title: pageTitle("Journey"), desc: "Krish Gangani's self-taught game development journey.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= NOW (§24) ================= */
  function nowPage() {
    var n = D().nowData;
    // freshness computed live in the browser against the stamped date
    var days = 999, fresh = "stale";
    try { days = Math.floor((Date.now() - new Date(n.updated + "T00:00:00").getTime()) / 86400000); } catch (e) {}
    if (days < 0) days = 0;
    if (days <= 21) fresh = "fresh"; else if (days <= 60) fresh = "aging"; else fresh = "stale";
    var freshLabel = { fresh: "Fresh", aging: "Still current", stale: "May be out of date" }[fresh];
    var freshColor = { fresh: "var(--ok)", aging: "var(--warn)", stale: "var(--muted)" }[fresh];
    var ago = days === 0 ? "today" : days === 1 ? "yesterday" : days + " days ago";

    var threads = n.focus.threads.map(function (t) { return "<span class='chip'>" + esc(t) + "</span>"; }).join("");
    var learn = n.learning.map(function (l) { return "<span class='chip'>" + esc(l) + "</span>"; }).join("");
    var updates = n.updates.map(function (u) { return "<li><span class='date mono'>" + esc(u.date) + "</span><span>" + esc(u.text) + "</span></li>"; }).join("");
    var next = n.next.map(function (x) { return "<li><span>" + esc(x.text) + "</span><span class='tag'>" + esc(x.tag) + "</span></li>"; }).join("");

    var html = head("Currently building", "Now.", esc(n.currentTruth)) +
      "<div class='now-stamp reveal'><span class='dot' style='background:" + freshColor + "'></span>" +
        "<span>Last updated <time datetime='" + n.updated + "'>" + n.updated + "</time> · " + ago + "</span>" +
        "<span class='now-fresh' style='color:" + freshColor + "'>" + freshLabel + "</span></div>" +
      "<div class='grid-2' style='margin-top:var(--s-5)'>" +
        "<div class='card reveal' style='border-left:3px solid var(--gold)'><span class='eyebrow'>Main focus</span>" +
          "<h3 style='margin:6px 0'>" + esc(n.focus.title) + "</h3><p>" + esc(n.focus.body) + "</p>" +
          "<div class='chip-row' style='margin-top:12px'>" + threads + "</div></div>" +
        "<div class='card reveal'><span class='eyebrow'>Learning</span><div class='chip-row' style='margin-top:10px'>" + learn + "</div>" +
          "<span class='eyebrow' style='display:block;margin-top:18px'>Next</span><ul class='now-next'>" + next + "</ul></div>" +
      "</div>" +
      "<div class='card reveal' style='margin-top:var(--s-5)'><span class='eyebrow'>Recent updates</span><ul class='now-feed'>" + updates + "</ul></div>" +
      "<div class='reveal' style='margin-top:var(--s-5);display:flex;gap:12px;flex-wrap:wrap;align-items:center'>" +
        "<a class='btn primary' href='#/contact'>Build with me →</a>" +
        "<a class='btn ghost' href='#/journey'>The longer story</a>" +
        "<span class='muted' style='font-size:var(--fs-label)'>Inspired by nownownow.com — a standing answer to “what are you up to?”</span></div>";

    var jsonld = { "@context": "https://schema.org", "@type": "ProfilePage", dateModified: n.updated,
      mainEntity: { "@type": "Person", name: "Krish Gangani", jobTitle: "Unreal Engine Game Developer" } };
    return { title: pageTitle("Now"), desc: "What Krish Gangani is building right now — updated " + n.updated + ".", accent: "#5B5BD6", node: node(html), jsonld: jsonld, mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= LAB (§21) ================= */
  function lab() {
    var html = head("Interactive experiments", "Lab.", "Small calm real-time toys — proof the craft is live, not faked.") +
      "<div class='lab-grid'>" +
        "<div class='card reveal'><div class='orb-stage stage-orb'><canvas class='orb' data-fallback3d width='420' height='260' aria-label='A soft material orb you can scrub'></canvas></div>" +
          "<h3 style='margin-top:14px'>Material orb</h3><p class='muted'>A real-time procedural decay material — drag to scrub a 3D surface from clean to corrupted (falls back to a 2D render where WebGL is unavailable).</p>" +
          "<div class='infection'><span class='mono muted'>CLEAN</span><input type='range' min='0' max='100' value='30' class='orb-slider' aria-label='Material decay'/><span class='mono muted'>DECAYED</span></div></div>" +
        "<div class='card reveal'><div class='orb-stage stage-sigil'><span class='display' data-fallback3d style='font-size:4rem;color:var(--indigo)'>KG</span></div>" +
          "<h3 style='margin-top:14px'>The KG glass sigil</h3><p class='muted'>The signature 3D object — a soft liquid-glass mark that refracts the light around it. Rendered live in WebGL; a calm 2D mark stands in when 3D is off.</p>" +
          "<a class='btn ghost' href='#/work/decay' style='margin-top:10px'>See the real decay system →</a></div>" +
      "</div>";
    function mount(root) {
      KG.ui.reveal(root);
      var cv = root.querySelector(".orb"), sl = root.querySelector(".orb-slider");
      var labDecay = sl ? parseInt(sl.value, 10) / 100 : 0.3;
      if (cv && cv.getContext) {
        var ctx = cv.getContext("2d");
        function draw(v) {
          var W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H);
          var g = ctx.createRadialGradient(W * 0.42, H * 0.4, 8, W / 2, H / 2, 150);
          g.addColorStop(0, "#fff"); g.addColorStop(0.5, "#BFE6CF");
          g.addColorStop(1, "rgb(" + Math.round(60 + v * 0.9) + "," + Math.round(120 - v * 0.6) + "," + Math.round(70) + ")");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H / 2, 110, 0, 6.2832); ctx.fill();
          ctx.fillStyle = "rgba(46,46,30," + (v / 200) + ")";
          for (var i = 0; i < v; i++) { var a = Math.random() * 6.28, rr = Math.random() * 105;
            ctx.beginPath(); ctx.arc(W / 2 + Math.cos(a) * rr, H / 2 + Math.sin(a) * rr, Math.random() * 3 + 1, 0, 6.28); ctx.fill(); }
        }
        draw(parseInt(sl.value, 10));
        sl.addEventListener("input", function () { labDecay = parseInt(sl.value, 10) / 100; draw(parseInt(sl.value, 10)); });
      } else if (sl) {
        sl.addEventListener("input", function () { labDecay = parseInt(sl.value, 10) / 100; });
      }
      // upgrade to real WebGL when available; otherwise the 2D/static fallbacks above remain
      if (KG.scene3d) {
        KG.scene3d.decayOrb(root.querySelector(".stage-orb"), function () { return labDecay; });
        KG.scene3d.glassSigil(root.querySelector(".stage-sigil"));
      }
    }
    return { title: pageTitle("Lab"), desc: "Interactive real-time experiments by Krish Gangani.", accent: "#2E9E6B", node: node(html), mount: mount };
  }

  /* ================= CONTACT (§25) ================= */
  function contact() {
    var c = D().contact;
    var channels = [
      ["Email", "<a href='mailto:" + c.email + "'>" + c.email + "</a>"],
      ["Phone", "<a href='tel:" + c.phoneTel + "'>" + c.phone + "</a>"],
      ["LinkedIn", "<a href='" + c.linkedin + "' target='_blank' rel='noopener'>" + c.linkedinShort + "</a>"],
      ["GitHub", "<a href='" + c.github + "' target='_blank' rel='noopener'>" + c.githubShort + "</a>"],
      ["Drive", "<a href='" + c.drive + "' target='_blank' rel='noopener'>Portfolio files</a>"],
      ["Base", "<span class='v'>Surat, India · IST (UTC+5:30)</span>"]
    ].map(function (r) { return "<div class='channel'><span class='k'>" + r[0] + "</span>" + r[1] + "</div>"; }).join("");

    var html = head("Let's build", "Say hello.", "Recruiter, collaborator, or fellow dev — I reply within 24 hours.") +
      "<div class='contact-grid'>" +
        "<form class='card reveal contact-form' novalidate>" +
          "<div class='field'><label for='cf-name'>Your name</label><input id='cf-name' name='name' autocomplete='name' required maxlength='60'/><div class='msg' aria-live='assertive'></div></div>" +
          "<div class='field'><label for='cf-email'>Your email</label><input id='cf-email' name='email' type='email' autocomplete='email' required/><div class='msg' aria-live='assertive'></div></div>" +
          "<div class='field'><label for='cf-intent'>What's this about?</label><select id='cf-intent' name='intent'><option>Recruiting</option><option>Collaboration</option><option>Freelance</option><option>Just saying hi</option></select></div>" +
          "<div class='field'><label for='cf-msg'>Message <span class='count'>0/1200</span></label><textarea id='cf-msg' name='message' rows='5' required maxlength='1200' placeholder='Roles, projects, or “let&#39;s build something”…'></textarea><div class='msg' aria-live='assertive'></div></div>" +
          "<div class='honeypot'><label>Company<input name='company' tabindex='-1' autocomplete='off' aria-hidden='true'/></label></div>" +
          "<button type='submit' class='btn primary lg' style='width:100%'>Send message →</button>" +
          "<p class='muted' style='font-size:var(--fs-label);margin-top:10px'>Opens your mail app, pre-filled to " + c.email + ". Prefer direct? Use the channels →</p>" +
        "</form>" +
        "<div class='card reveal'><h3 style='margin-bottom:14px'>Direct channels</h3><div class='channels'>" + channels + "</div></div>" +
      "</div>";

    function mount(root) {
      KG.ui.reveal(root);
      var form = root.querySelector(".contact-form");
      var msg = form.message, count = root.querySelector(".count");
      msg.addEventListener("input", function () { count.textContent = msg.value.length + "/1200"; });
      function mark(name, ok, text) {
        var input = form[name], field = input.closest(".field"), m = field.querySelector(".msg");
        field.classList.remove("valid", "bad");
        if (!input.value.trim()) { m.textContent = ""; return; }
        if (ok) { field.classList.add("valid"); m.textContent = ""; } else { field.classList.add("bad"); m.textContent = text; }
      }
      ["name", "email", "message"].forEach(function (n) { form[n].addEventListener("blur", function () { validate(false); }); });
      function validate(force) {
        var name = form.name.value.trim(), email = form.email.value.trim(), m = form.message.value.trim();
        var ne = name.length >= 2, ee = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email), me = m.length >= 10;
        function setF(nm, ok, txt) { var input = form[nm], field = input.closest(".field"), el = field.querySelector(".msg");
          field.classList.remove("valid", "bad"); if (!input.value.trim() && !force) { el.textContent = ""; return; }
          if (ok) { field.classList.add("valid"); el.textContent = ""; } else { field.classList.add("bad"); el.textContent = txt; } }
        setF("name", ne, "Please add your name."); setF("email", ee, "That email looks off."); setF("message", me, "A sentence or two, please.");
        return ne && ee && me;
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (form.company.value) { success(root, form); return; } // honeypot → silently "succeed"
        var last = 0; try { last = parseInt(localStorage.getItem("kg.lastsend") || "0", 10); } catch (_) {}
        if (Date.now() - last < 30000) { KG.audio.play("error"); KG.ui.toast("Give it a moment before sending again"); return; }
        if (!validate(true)) { KG.audio.play("error"); KG.ui.toast("Check the highlighted fields"); return; }
        var vals = { from_name: form.name.value.trim(), reply_to: form.email.value.trim(), intent: form.intent.value, message: form.message.value.trim() };
        var btn = form.querySelector("button[type=submit]"); if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
        function done() { try { localStorage.setItem("kg.lastsend", String(Date.now())); } catch (_) {} success(root, form); }
        function mailtoSend() {
          var subject = "Hello from " + vals.from_name + " — " + vals.intent;
          var body = "From: " + vals.from_name + "\nEmail: " + vals.reply_to + "\nAbout: " + vals.intent + "\n\n" + vals.message;
          try { window.location.href = "mailto:" + c.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); } catch (er) {}
          done();
        }
        var cfg = window.KG_EMAILJS;
        if (cfg && cfg.serviceId && cfg.templateId && cfg.publicKey) {
          // real serverless delivery — loads the EmailJS SDK only when keys are configured
          loadEmailJS(function (ej) {
            if (!ej) { mailtoSend(); return; }
            try { ej.init({ publicKey: cfg.publicKey }); } catch (_) {}
            try {
              ej.send(cfg.serviceId, cfg.templateId, { from_name: vals.from_name, reply_to: vals.reply_to, intent: vals.intent, message: vals.message, to_email: c.email })
                .then(function () { KG.audio.play("confirm"); done(); }, function () { mailtoSend(); });
            } catch (_) { mailtoSend(); }
          });
        } else { KG.audio.play("confirm"); mailtoSend(); }
      });
    }
    function success(root, form) {
      KG.audio.play("chime"); KG.ui.toast("Message ready in your mail app ✓");
      form.innerHTML = "<div class='center' style='padding:20px'><div style='font-size:42px;color:var(--ok)'>✓</div>" +
        "<h2 style='margin:8px 0'>Sent — talk soon.</h2><p class='muted'>I read every message personally and reply within 24 hours, usually faster. — Krish</p>" +
        "<div style='display:flex;gap:10px;justify-content:center;margin-top:14px'><a class='btn' href='#/work'>See the work</a><a class='btn ghost' href='#/resume'>Résumé</a></div></div>";
    }
    return { title: pageTitle("Contact"), desc: "Hire or collaborate with Krish Gangani — Unreal Engine game developer. thekrishgangani@gmail.com", accent: "#5B5BD6", node: node(html), mount: mount };
  }

  /* ================= BLOG (§26) ================= */
  function blog() {
    var items = D().blog.map(function (b) {
      return "<a class='blog-item reveal' href='#/blog/" + b.slug + "'><span class='date mono'>" + esc(b.date) + "</span>" +
        "<div><h3>" + esc(b.title) + "</h3><p class='muted'>" + esc(b.excerpt) + "</p></div></a>";
    }).join("");
    var html = head("Notes from the atelier", "Devlog.", "How each system was built — written as I ship them.") + "<div class='blog-list'>" + items + "</div>";
    return { title: pageTitle("Devlog"), desc: "Devlogs by Krish Gangani on building UE5 gameplay systems: generic enemy class, procedural decay, self-taught real-time.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }
  function post(slug) {
    var b = D().post(slug); if (!b) return notFound();
    var list = D().blog, ix = list.indexOf(b);
    var prev = ix > 0 ? list[ix - 1] : null, next = ix < list.length - 1 ? list[ix + 1] : null;
    var words = b.body.reduce(function (n, blk) { return n + blk[1].split(/\s+/).length; }, 0);
    var mins = Math.max(1, Math.round(words / 200));
    var body = b.body.map(function (blk) { return "<" + blk[0] + ">" + esc(blk[1]) + "</" + blk[0] + ">"; }).join("");
    var nav = "<div class='proj-nav' style='margin-top:var(--s-7)'>" +
      (prev ? "<a class='btn' href='#/blog/" + prev.slug + "'>← " + esc(prev.title) + "</a>" : "<span></span>") +
      "<a class='btn primary' href='#/contact'>Like this? Let's build →</a>" +
      (next ? "<a class='btn' href='#/blog/" + next.slug + "'>" + esc(next.title) + " →</a>" : "<span></span>") + "</div>";
    var html = "<a class='btn ghost reveal' href='#/blog' style='margin-bottom:var(--s-5)'>← Devlog</a>" +
      "<article class='prose reveal'><span class='eyebrow'>" + esc(b.date) + " · " + mins + " min read</span>" +
      "<h1 style='font-size:var(--fs-h1);margin:8px 0 var(--s-4)'>" + esc(b.title) + "</h1>" + body + "</article>" + nav;
    var jsonld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: b.title, description: b.excerpt,
      datePublished: b.date + "-01", author: { "@type": "Person", name: "Krish Gangani" },
      publisher: { "@type": "Person", name: "Krish Gangani" }, keywords: "Unreal Engine, UE5, C++, gameplay programming" };
    return { title: pageTitle(b.title), desc: b.excerpt, accent: "#5B5BD6", node: node(html), jsonld: jsonld, mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= USES (§27) ================= */
  function uses() {
    var html = head("Tools & setup", "Uses.", "") +
      "<div class='card reveal'><div class='vitals'>" + D().uses.map(function (u) { return "<div class='v'><span class='k'>" + esc(u[0]) + "</span><span>" + esc(u[1]) + "</span></div>"; }).join("") + "</div></div>";
    return { title: pageTitle("Uses"), desc: "The tools Krish Gangani builds with.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= ENDORSEMENTS (§27) ================= */
  function endorsements() {
    var html = head("What people say", "Endorsements.", "Notes on the work and the journey.") +
      "<div class='grid-2'>" + D().endorsements.map(function (e) { return "<div class='card lift reveal quote-card'><blockquote>“" + esc(e.quote) + "”</blockquote><div class='who'>— " + esc(e.who) + "</div></div>"; }).join("") + "</div>";
    return { title: pageTitle("Endorsements"), desc: "Endorsements for Krish Gangani's UE5 gameplay work.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= STYLEGUIDE (§27) ================= */
  function styleguide() {
    var swatches = ["paper", "surface", "ink", "indigo", "gold", "lavender", "peach", "mint", "sky", "rose", "lilac", "ok", "warn", "err"];
    var sw = swatches.map(function (s) { return "<div class='card' style='padding:0;overflow:hidden'><div style='height:64px;background:var(--" + s + ")'></div><div style='padding:10px;font-family:var(--font-mono);font-size:var(--fs-label)'>--" + s + "</div></div>"; }).join("");
    var html = head("The LUMEN system", "Style guide.", "The living tokens behind this site — they re-theme instantly with the theme toggle.") +
      "<h3 class='reveal' style='margin-bottom:var(--s-3)'>Color</h3><div class='grid-3 reveal' style='grid-template-columns:repeat(auto-fill,minmax(140px,1fr))'>" + sw + "</div>" +
      "<h3 class='reveal' style='margin:var(--s-6) 0 var(--s-3)'>Type</h3>" +
      "<div class='card reveal'><div class='display' style='font-size:var(--fs-h1)'>Display — Hanken Grotesk</div><p style='font-size:var(--fs-h3)'>Body — clean grotesk, 1.6 line-height.</p><p class='mono'>Mono — JetBrains Mono · labels, code, coords.</p></div>" +
      "<h3 class='reveal' style='margin:var(--s-6) 0 var(--s-3)'>Components</h3>" +
      "<div class='reveal' style='display:flex;gap:12px;flex-wrap:wrap;align-items:center'><a class='btn primary'>Primary</a><a class='btn'>Secondary</a><a class='btn ghost'>Ghost</a><span class='chip'>chip</span><span class='pill-status'><span class='dot'></span>status</span></div>";
    return { title: pageTitle("Style guide"), desc: "The KG · LUMEN design system tokens.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= THANKS / COLOPHON (§27) ================= */
  function thanks() {
    var html = head("Colophon", "Thanks for visiting.", "") +
      "<div class='card reveal'><p class='lead'>This site — KG · LUMEN — is a soft, premium, real-time portfolio: an atelier of light.</p>" +
      "<p class='measure' style='margin-top:14px'>Built as a dependency-free static site: adaptive light/dark themes, a Living-Light interface, warm Web-Audio sound, calm motion, and a full SEO text layer. Type: Hanken Grotesk · clean grotesk · JetBrains Mono. Under all the luxury, an honest portfolio of a self-taught UE5 gameplay developer.</p>" +
      "<p class='muted mono' style='margin-top:16px;font-size:var(--fs-label)'>“Real-time worlds, softly lit.”</p>" +
      "<a class='btn primary' href='#/contact' style='margin-top:18px'>Say hello →</a></div>";
    return { title: pageTitle("Thanks"), desc: "Colophon for the KG · LUMEN portfolio.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= SITEMAP (§27) ================= */
  function sitemapPage() {
    var rows = D().sitemap.map(function (s) { return "<a class='channel reveal' href='#" + s.path + "' style='text-decoration:none'><span class='k'>" + esc(s.path) + "</span><span><b>" + esc(s.label) + "</b> — <span class='muted'>" + esc(s.desc) + "</span></span></a>"; }).join("");
    var html = head("Everything, in one place", "Sitemap.", "") + "<div class='channels'>" + rows + "</div>";
    return { title: pageTitle("Sitemap"), desc: "All pages of the Krish Gangani portfolio.", accent: "#5B5BD6", node: node(html), mount: function (r) { KG.ui.reveal(r); } };
  }

  /* ================= SECRET (§32) ================= */
  function secret() {
    var html = "<div class='center-screen'><span class='eyebrow'>You found it</span>" +
      "<h1 class='display'>A small reward.</h1>" +
      "<p class='measure muted' style='margin:0 auto'>Curiosity is a developer's best trait. Here's the truth, plainly: Krish Gangani builds real-time gameplay systems in Unreal Engine 5, he's self-taught and relentless, and he'd love to build with your team.</p>" +
      "<div style='display:flex;gap:12px;justify-content:center;margin-top:8px'><a class='btn primary' href='#/contact'>Reach out →</a><a class='btn' href='#/'>Back home</a></div></div>";
    function mount(r) { if (KG.delight && KG.delight.record("secret", "The lantern room")) { /* recorded */ } else { KG.audio.play("chime"); KG.ui.toast("Secret unlocked ✦"); } }
    return { title: pageTitle("Secret"), desc: "A small reward for the curious.", accent: "#C8A86B", node: node(html), mount: mount };
  }

  /* ================= 404 ================= */
  function notFound() {
    var html = "<div class='center-screen'><span class='eyebrow'>404</span><h1 class='display'>Page not found.</h1>" +
      "<p class='measure muted' style='margin:0 auto'>That page hasn't been rendered. Let's get you back into the light.</p>" +
      "<div style='display:flex;gap:12px;justify-content:center;margin-top:8px'><a class='btn primary' href='#/'>Home</a><a class='btn' href='#/work'>See the work</a><a class='btn ghost' href='#/contact'>Contact</a></div></div>";
    return { title: pageTitle("Page not found"), desc: "This page was not found.", accent: "#C25B5B", node: node(html), mount: function () {} };
  }

  var _ejLoading = false, _ejCbs = [];
  function loadEmailJS(cb) {
    if (window.emailjs) { cb(window.emailjs); return; }
    _ejCbs.push(cb);
    if (_ejLoading) return; _ejLoading = true;
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"; s.async = true;
    s.onload = function () { _ejCbs.splice(0).forEach(function (f) { f(window.emailjs || null); }); };
    s.onerror = function () { _ejCbs.splice(0).forEach(function (f) { f(null); }); };
    document.head.appendChild(s);
  }

  function copy(text) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text); return; } } catch (e) {}
    try { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); } catch (e) {}
  }

  function get(path) {
    if (path === "/" || path === "") return home();
    if (path === "/work" || path === "/projects") return work();
    if (path.indexOf("/work/") === 0) return project(path.replace("/work/", ""));
    if (path.indexOf("/projects/") === 0) return project(path.replace("/projects/", ""));
    if (path === "/about") return about();
    if (path === "/skills") return skills();
    if (path === "/resume") return resume();
    if (path === "/process") return process();
    if (path === "/journey") return journey();
    if (path === "/now") return nowPage();
    if (path === "/lab") return lab();
    if (path === "/contact") return contact();
    if (path === "/blog") return blog();
    if (path.indexOf("/blog/") === 0) return post(path.replace("/blog/", ""));
    if (path === "/uses") return uses();
    if (path === "/endorsements") return endorsements();
    if (path === "/styleguide") return styleguide();
    if (path === "/thanks") return thanks();
    if (path === "/sitemap") return sitemapPage();
    if (path === "/secret") return secret();
    return notFound();
  }

  return { get: get, buildFooter: buildFooter };
})();
