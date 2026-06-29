/* ===================================================================
   KG // LUMEN — CANONICAL DATA (Spine §2–§3, §11)
   Identity, contacts, projects, skills are load-bearing — verbatim.
   Asset paths point one level up (the real files live beside /lumen).
   =================================================================== */
window.KG = window.KG || {};

KG.data = (function () {
  "use strict";

  var profile = {
    name: "Krish Gangani",
    legalName: "Gangani Krish Prakashbhai",
    role: "Unreal Engine Game Developer",
    roleLong: "Unreal Engine Game Developer — Gameplay Systems (C++ & Blueprint)",
    atelier: "Real-time Gameplay Atelier",
    location: "Surat, India",
    coords: "21.17°N 72.83°E",
    education: "B.E. Information Technology, SSASIT, Surat — 2023–2027 (Expected)",
    experience: "Self-Directed Game Development (Present). ~2 months in; intensive daily, project-driven learning. Building an open-world Action RPG as the primary project.",
    languages: "English (Professional) · Hindi (Native) · Gujarati (Native)",
    hardSkills: "Unreal Engine 5 · C++ · Blueprints · Visual Scripting · Git & GitHub",
    softSkills: "Problem Solving · Team Collaboration · Communication",
    portrait: "assets/img/krish-portrait.jpg",
    resume: "assets/docs/krish-gangani-resume.pdf",
    achievements: [
      "Independently prototyped three production-quality UE5 gameplay systems from scratch.",
      "Self-taught UE5 + C++ via disciplined, project-driven learning.",
      "Engineered a real-time procedural material system with full Blueprint-driven control."
    ]
  };

  var contact = {
    email: "thekrishgangani@gmail.com",
    phone: "+91 9773120553",
    phoneTel: "+919773120553",
    linkedin: "https://linkedin.com/in/krishgangani",
    linkedinShort: "/in/krishgangani",
    github: "https://github.com/KrishGangani",
    githubShort: "/KrishGangani",
    drive: "https://drive.google.com/drive/folders/1wOI16TxqXkXXAe1zqHFqf3YL-wtefiG4"
  };

  var taglines = [
    "Real-time worlds, softly lit.",
    "Systems, crafted in light.",
    "I build the systems games are made of.",
    "Self-taught. Real-time. Relentless."
  ];

  // top-bar links + full page map (§10, §11)
  var nav = [
    { path: "/work", label: "Work" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/contact", label: "Contact" }
  ];
  var sitemap = [
    { path: "/", label: "Home", desc: "The soft title + hero" },
    { path: "/work", label: "Work", desc: "Five real UE5 systems" },
    { path: "/about", label: "About", desc: "The developer" },
    { path: "/skills", label: "Skills", desc: "Interactive skill tree" },
    { path: "/resume", label: "Résumé / Dossier", desc: "Viewer + download" },
    { path: "/process", label: "Process", desc: "How I build" },
    { path: "/journey", label: "Journey", desc: "The timeline" },
    { path: "/now", label: "Now", desc: "Currently building" },
    { path: "/lab", label: "Lab / Playground", desc: "Interactive experiments" },
    { path: "/blog", label: "Devlog", desc: "Notes from the atelier" },
    { path: "/uses", label: "Uses", desc: "Tools & setup" },
    { path: "/endorsements", label: "Endorsements", desc: "What people say" },
    { path: "/styleguide", label: "Style guide", desc: "The LUMEN system" },
    { path: "/contact", label: "Contact", desc: "Let's build" },
    { path: "/thanks", label: "Thanks", desc: "Colophon" },
    { path: "/secret", label: "Secret", desc: "A small reward" }
  ];

  var projects = [
    {
      slug: "combat", title: "Action RPG Combat System", codename: "KG//COMBAT",
      type: "Flagship / Main Project", status: "Flagship · In active development",
      accent: "#E0A85B", accentSoft: "#F4E6BE", accentInk: "#B98A2E",
      tech: ["UE5", "C++", "Blueprint", "Niagara", "MetaSounds", "Motion Warping"],
      video: "assets/video/combat.mp4", webm: "assets/video/combat.webm", poster: "assets/video/combat-poster.jpg", hasVideo: true,
      glyph: "⚔", flagship: true,
      one: "Add a new enemy by tuning patrol/attack/combat radius — zero logic rewrite.",
      briefing: "A modular, scalable Action RPG combat foundation built for reuse first. One Generic Enemy Class spawns entirely new enemy types by tuning parameters — patrol radius, combat range, attack radius — with zero logic rewrites. A reusable Animation Blueprint template creates new archetypes by swapping montages, not rebuilding systems. Motion Warping adaptive hit-reactions, Niagara VFX, MetaSounds context-aware audio. The engine room of my open-world Action RPG.",
      objectives: [
        "New enemies by parameters, not duplicated logic",
        "One Animation BP template that retargets attack / hit / death montages",
        "Adaptive, surface-accurate hits via Motion Warping",
        "Niagara VFX + MetaSounds context-aware audio",
        "Prove it scales into a full Action RPG"
      ],
      systems: [
        ["Generic Enemy Class", "Param-driven behavior, no per-enemy rewrites."],
        ["Reusable Animation BP Template", "Swap montages → a new archetype instantly."],
        ["Motion Warping", "Adaptive, surface-accurate hit reactions."],
        ["Niagara VFX", "High-fidelity impact effects."],
        ["MetaSounds", "Dynamic, context-aware combat audio."],
        ["Clean Modular Architecture", "Designer- and programmer-friendly."]
      ],
      useCases: [],
      result: "A production-ready combat core. It feeds the primary portfolio project."
    },
    {
      slug: "fps-horror", title: "FPS Horror Prototype", codename: "KG//SURVIVAL",
      type: "First-Person Survival", status: "Playable · In development",
      accent: "#F3C7CE", accentSoft: "#F3C7CE", accentInk: "#C26173",
      tech: ["UE5", "Blueprint", "C++", "Animation System"],
      video: "assets/video/fps-horror.mp4", webm: "assets/video/fps-horror.webm", poster: "assets/video/fps-horror-poster.jpg", hasVideo: true, glyph: "◐",
      one: "True FPS aim rotation, dynamic head-bob, RE7-style proximity interaction.",
      briefing: "A first-person horror prototype obsessed with realism. A True FPS Aim Rotation drives the spine to follow where you look; head-bob simulates footfalls; Turn-In-Place keeps the character honest when stationary. Interaction is Resident Evil 7-inspired — proximity and focus drive context prompts. Walls react: the hands rise so head and hands never clip geometry. Built modular so it grows into a full horror game.",
      objectives: [
        "Directional movement with blending + Sync Markers",
        "Dynamic head-bob for believable motion",
        "Spine-driven True FPS aim + Turn-In-Place",
        "RE7-style proximity / context interaction",
        "Wall interaction: clipping prevention (head + hands) + hand-sway",
        { text: "Inventory · Weapon · Objective · Leaning · Notes/Collectibles", locked: true }
      ],
      systems: [
        ["Directional Movement + Sync Markers", "Smooth, ultra-realistic locomotion."],
        ["Dynamic Head-Bob", "Simulated footfalls."],
        ["True FPS Aim Rotation", "The spine follows the camera."],
        ["Turn-In-Place", "Realistic stationary rotation."],
        ["RE7-Style Interaction", "Proximity + focus context prompts."],
        ["Realistic Wall Interaction", "Hand-sway + clipping prevention."],
        ["Modular Architecture", "Built to grow into a full game."]
      ],
      useCases: [],
      result: "A believable first-person foundation, shipping new systems continuously."
    },
    {
      slug: "decay", title: "Procedural Decay Material System", codename: "KG//CORRUPTION",
      type: "Real-time Material System", status: "System online",
      accent: "#BFE6CF", accentSoft: "#BFE6CF", accentInk: "#2E9E6B",
      tech: ["UE5", "Material Editor", "Blueprint", "Procedural Noise", "Nanite"],
      video: "assets/video/decay.mp4", webm: "assets/video/decay.webm", poster: "assets/video/decay-poster.jpg", hasVideo: true, glyph: "❋", infection: true,
      one: "Real-time clean→decayed blend via procedural noise. Full PBR control, Nanite-ready.",
      briefing: "A real-time procedural decay system for character materials. It blends a clean surface and an infected one through a procedural-noise mask so decay spreads organically — never tiled. It drives the full PBR stack at once (base color, metallic, roughness, emissive, normals, AO) with intensity/contrast control, optional infection glow, displacement-driven swelling/bubbling/erosion, and an optional time-based pulse. Every parameter is Blueprint-controllable, so decay reacts to gameplay. Standard + Nanite compatible.",
      objectives: [
        "Organic, non-repetitive noise decay mask",
        "Drive all six PBR channels with intensity/contrast",
        "Optional emissive infection glow (off by default)",
        "Displacement: swelling · bubbling · erosion",
        "Optional animated pulse for spreading infection",
        "Expose everything to Blueprint for gameplay",
        "Verify standard + Nanite parity"
      ],
      systems: [
        ["Dynamic Noise Mask", "Organic, non-repetitive decay."],
        ["Full PBR Attribute Control", "All six channels at once."],
        ["Optional Emissive Glow", "Infection / energy decay."],
        ["Displacement Deformation", "Swelling · bubbling · erosion."],
        ["Animated Pulse", "Living, spreading infection."],
        ["Blueprint Real-Time Control", "Gameplay-driven decay."],
        ["Standard + Nanite Compatible", "Consistent across renderers."]
      ],
      useCases: ["Zombie / Infection", "Damage Viz", "Environmental Corruption", "Sci-Fi Mutation", "Horror VFX", "Human→Infected cinematics"],
      result: "One material, infinite decay states, no extra texture sets."
    },
    {
      slug: "soft-cover", title: "Procedural Soft Cover System", codename: "KG//TACTICAL",
      type: "Procedural Animation / Traversal", status: "System online",
      accent: "#C4E2F2", accentSoft: "#C4E2F2", accentInk: "#3E91C9",
      tech: ["UE5", "Blueprint", "C++", "IK/Procedural Animation"],
      video: "assets/video/soft-cover.mp4", webm: "assets/video/soft-cover.webm", poster: "assets/video/soft-cover-poster.jpg", hasVideo: true, glyph: "◈",
      one: "Last-of-Us-style cover with no predefined nodes. Real-time surface detection, IK hand placement.",
      briefing: "A real-time procedural cover system with the tactile feel of The Last of Us — no pre-authored cover animations, no fixed nodes. The character detects any surface, snaps and aligns smoothly, sticks while sliding sideways, and detaches naturally on intent. A procedural posture layer applies the crouched stance; upper-body blends with locomotion; IK places each hand with correct orientation; breathing micro-motion keeps it alive; adaptive collision + rotation blending kill jitter and clipping. Works on any geometry.",
      objectives: [
        "Intelligent real-time surface detection (no nodes)",
        "Smooth entry + perfect wall alignment",
        "Sticky sideways movement maintaining contact",
        "Adaptive rotation blending + adaptive collision",
        "Procedural posture + upper-body blend",
        "IK hand placement with accurate orientation",
        "Secondary breathing motion + natural detach"
      ],
      systems: [
        ["Intelligent Surface Detection", "Any geometry, no cover nodes."],
        ["Dynamic Entry & Alignment", "Smooth snap, perfect alignment."],
        ["Sticky Movement", "Maintains contact while sliding."],
        ["Smooth Rotation Handling", "Adaptive blending, zero jitter."],
        ["Adaptive Collision", "Better spacing, no clipping."],
        ["Procedural Posture + Upper-Body Blend", "Crouched stance, blended locomotion."],
        ["Procedural Hand IK", "Accurate placement + orientation."],
        ["Secondary Motion + Natural Detach", "Breathing; intent-based exit."]
      ],
      useCases: ["Stealth", "Third-Person Shooter", "Tactical Movement", "NPC AI cover", "Cinematic interaction"],
      result: "Next-gen cover on any geometry, with reduced animation dependency."
    },
    {
      slug: "porsche", title: "Porsche Cinematic Shot", codename: "KG//SHOWCASE",
      type: "Cinematic / Rendering", status: "Render complete",
      accent: "#E0CBEC", accentSoft: "#E0CBEC", accentInk: "#9B6FBF",
      tech: ["UE5", "Sequencer", "Lighting", "Materials", "Rendering"],
      video: "assets/video/porsche.mp4", webm: "assets/video/porsche.webm", poster: "assets/video/porsche-poster.jpg", hasVideo: true, glyph: "◇",
      one: "A Porsche rendered in a fully-lit architectural scene.",
      briefing: "A high-fidelity cinematic render — a Porsche staged in a fully designed architectural environment. The scene is built for depth and mood; the car materials are authored for realistic reflections and finishes; atmosphere and lighting are tuned (exposure, shadows, environmental FX) for a true cinematic look; the camera runs through Sequencer; a high-quality final render is optimized for impact. Proof I can light, shade, and render — not just script gameplay.",
      objectives: [
        "Compose a custom architectural environment",
        "Author realistic car materials (reflections · finishes)",
        "Tune atmosphere + lighting (exposure · shadows · FX)",
        "Drive the cinematic camera via Sequencer",
        "Deliver a high-quality render optimized for impact"
      ],
      systems: [
        ["Custom Environment Design", "Architectural scene for depth + mood."],
        ["Realistic Car Materials", "Reflections, finishes, fidelity."],
        ["Advanced Atmosphere & Lighting", "Exposure, shadows, environmental FX."],
        ["Sequencer Camera Work", "Smooth, dynamic cinematic motion."],
        ["High-Quality Final Render", "Optimized for visual impact."]
      ],
      useCases: [],
      result: "Cinematic scene craft — lighting, materials, realism."
    }
  ];
  function project(slug) { for (var i = 0; i < projects.length; i++) if (projects[i].slug === slug) return projects[i]; return null; }

  var skills = [
    { branch: "Engine & Gameplay", accent: "#5B5BD6", nodes: [
      { name: "Unreal Engine 5", tier: "Core", prof: 78, honest: "My daily engine. Five systems built from zero in ~8 weeks." },
      { name: "Blueprints", tier: "Core", prof: 80, honest: "Where I prototype fastest — every system here is Blueprint-driven." },
      { name: "C++ (Gameplay)", tier: "Growing", prof: 62, honest: "Comfortable in gameplay C++; still leveling pointers/templates." },
      { name: "Visual Scripting", tier: "Strong", prof: 75, honest: "Complex node graphs that stay readable and reusable." }
    ]},
    { branch: "Systems Crafted", accent: "#2E9E6B", nodes: [
      { name: "Procedural Materials", tier: "Strong", prof: 70, honest: "Real-time clean→decayed blends, full PBR, Blueprint-controllable." },
      { name: "Motion Warping", tier: "Project-proven", prof: 65, honest: "Adaptive hit-reactions that land on the target." },
      { name: "Niagara VFX", tier: "Project-proven", prof: 60, honest: "High-fidelity combat impact effects." },
      { name: "IK / Procedural Anim", tier: "Project-proven", prof: 62, honest: "Hand placement on any wall surface, correct orientation." },
      { name: "MetaSounds", tier: "Project-proven", prof: 55, honest: "Dynamic, context-aware combat audio." }
    ]},
    { branch: "Pipeline & Craft", accent: "#B98A2E", nodes: [
      { name: "Git & GitHub", tier: "Solid", prof: 70, honest: "Every project versioned — branches, commits, clean history." },
      { name: "Sequencer / Cinematics", tier: "Solid", prof: 65, honest: "Drove a full Porsche cinematic — smooth camera work." },
      { name: "Nanite", tier: "Working", prof: 58, honest: "Verified material parity across standard + Nanite." }
    ]},
    { branch: "Human", accent: "#C26173", nodes: [
      { name: "Problem Solving", tier: "Strong", prof: 85, honest: "Strong OOP foundation; I rebuild until the system is right." },
      { name: "Communication", tier: "Strong", prof: 78, honest: "I can explain a system, not just build it." },
      { name: "Team Collaboration", tier: "Ready", prof: 80, honest: "Ready to build at scale with a professional team." }
    ]}
  ];

  var journey = [
    { when: "2023", title: "Origin — SSASIT", body: "Began B.E. Information Technology in Surat. Built a strong OOP and communication foundation." },
    { when: "~8 weeks ago", title: "All in", body: "Made the call: go all-in on professional game development. Daily, project-driven learning begins." },
    { when: "Sprint", title: "Action RPG Combat", body: "Prototyped a modular combat system — Generic Enemy Class, reusable AnimBP, Motion Warping, Niagara, MetaSounds.", link: "/work/combat" },
    { when: "Sprint", title: "FPS Horror", body: "True FPS aim, head-bob, turn-in-place, RE7-style interaction, wall-aware hands.", link: "/work/fps-horror" },
    { when: "Sprint", title: "Decay System", body: "Real-time procedural decay material — noise mask, displacement, Blueprint-controllable, Nanite-ready.", link: "/work/decay" },
    { when: "Sprint", title: "Soft Cover + Cinematic", body: "Procedural soft-cover IK system plus a Porsche cinematic render.", link: "/work/soft-cover" },
    { when: "Now", title: "Open-world Action RPG", body: "Folding the combat prototype into a full open-world Action RPG.", active: true, link: "/work/combat" },
    { when: "Next", title: "Join a team", body: "Seeking a professional game-dev team to build at scale.", link: "/contact" }
  ];

  var now = [
    "Building an open-world Action RPG around the combat core.",
    "Deepening gameplay C++ — components, interfaces, gameplay tags.",
    "Polishing the procedural decay material toward a reusable plugin.",
    "Writing devlogs on each system as I ship it.",
    "Open to a junior / trainee gameplay-programmer role."
  ];

  // §24 — the /now letter with a real freshness stamp
  var nowData = {
    updated: "2026-06-23",
    currentTruth: "Two months all-in, shipping a system at a time, and folding it all into one open-world Action RPG.",
    focus: {
      title: "An open-world Action RPG around the combat core",
      body: "Taking the Generic Enemy Class and reusable Animation BP from the combat prototype and growing them into a real game — traversal, factions, and the soft-cover system folded into one world.",
      threads: ["Generic Enemy Class → faction variety", "Reusable AnimBP → new archetypes", "Soft cover + traversal integration"]
    },
    learning: ["Gameplay C++ — components, interfaces, gameplay tags", "Decay material → reusable plugin", "Sequencer-driven cinematics", "Cleaner Git workflow"],
    updates: [
      { date: "2026-06", text: "Wired the soft-cover system into the combat prototype's traversal." },
      { date: "2026-05", text: "Shipped the procedural decay material and wrote it up as a devlog." },
      { date: "2026-04", text: "Landed True FPS aim rotation + head-bob in the horror prototype." },
      { date: "2026-03", text: "Generic Enemy Class went fully parameter-driven — zero per-enemy logic." }
    ],
    next: [
      { text: "Faction AI on top of the Generic Enemy Class", tag: "soon" },
      { text: "Package the decay material as a reusable plugin", tag: "soon" },
      { text: "A small vertical slice of the open-world RPG", tag: "exploring" },
      { text: "More devlogs — one per system", tag: "ongoing" }
    ]
  };

  var blog = [
    { slug: "generic-enemy-class", date: "2026-06", title: "One enemy class, every enemy",
      excerpt: "How a Generic Enemy Class lets me ship new enemy types by tuning three radii.",
      body: [
        ["p", "The fastest way to slow an Action RPG down is to copy-paste an enemy. My first real combat decision was to refuse that."],
        ["h2", "The idea"],
        ["p", "One Generic Enemy Class exposes patrol radius, combat range, and attack radius as parameters. A grunt and a heavy are the same class with different numbers — no duplicated logic, no per-enemy spaghetti."],
        ["h2", "Animation without rebuilds"],
        ["p", "A reusable Animation Blueprint template retargets attack, hit-reaction, and death montages. New archetype? Swap montages, not systems. Motion Warping makes every hit land on the actual target instead of a baked spot."],
        ["p", "The payoff is scale: the combat core is ready to feed a full open-world RPG."]
      ]},
    { slug: "procedural-decay", date: "2026-05", title: "One material, infinite decay",
      excerpt: "A real-time procedural decay material that drives the whole PBR stack from a noise mask.",
      body: [
        ["p", "Decay is usually a second set of textures. I wanted it to be a parameter."],
        ["h2", "A noise mask, not tiles"],
        ["p", "A procedural-noise mask spreads corruption organically — never tiled, never repeating. It drives base color, metallic, roughness, emissive, normals, and AO at once, with intensity and contrast control."],
        ["h2", "Blueprint-controllable"],
        ["p", "Every parameter is exposed to Blueprint, so decay reacts to gameplay: take damage, get infected, transform on cue. It's standard- and Nanite-compatible, with optional displacement and an animated pulse."]
      ]},
    { slug: "self-taught-realtime", date: "2026-04", title: "Learning UE5 the hard way, on purpose",
      excerpt: "Two months of disciplined, project-driven learning — and why it sticks.",
      body: [
        ["p", "I didn't watch a course front-to-back. I picked systems real games need and built them until they worked."],
        ["h2", "Project-driven"],
        ["p", "Combat, horror movement, procedural materials, cover, cinematics — each one taught me a slice of UE5 and C++ that a tutorial never would. The friction is the point: the way that's hard is the way that sticks."],
        ["p", "I'm two months in and improving every day. I'm ready to bring that momentum to a team."]
      ]},
    { slug: "true-fps-aim", date: "2026-03", title: "Making the body believe the camera",
      excerpt: "True FPS aim rotation, head-bob, and turn-in-place — why the spine has to follow your eyes.",
      body: [
        ["p", "Most first-person prototypes float a camera in front of a frozen torso. That's the moment immersion dies."],
        ["h2", "The spine follows the camera"],
        ["p", "True FPS Aim Rotation drives the spine to follow where you look, so the body reads as one connected thing. Head-bob simulates real footfalls, and Turn-In-Place keeps the character honest when you stop and rotate."],
        ["h2", "Walls that react"],
        ["p", "An RE7-style proximity system raises the hands to meet surfaces, so head and hands never clip through geometry. Built modular, it grows toward a full horror game."]
      ]},
    { slug: "soft-cover-ik", date: "2026-02", title: "Cover with no cover nodes",
      excerpt: "A Last-of-Us-style procedural cover system that detects any surface and places hands with IK.",
      body: [
        ["p", "Fixed cover nodes are a level-designer tax. I wanted cover that just works against any wall."],
        ["h2", "Detect, align, stick"],
        ["p", "The character detects a surface in real time, snaps and aligns, and sticks while sliding sideways — detaching naturally on intent. A procedural posture layer applies the crouched stance and blends with locomotion."],
        ["h2", "Hands that land"],
        ["p", "IK places each hand on the wall with correct orientation; breathing micro-motion keeps it alive; adaptive collision and rotation blending kill jitter. It works on any geometry, with far less authored animation."]
      ]},
    { slug: "lighting-a-render", date: "2026-01", title: "Proving I can light, not just script",
      excerpt: "A Porsche cinematic in a fully-lit architectural scene — materials, exposure, and Sequencer.",
      body: [
        ["p", "A gameplay programmer who can also light a scene is twice as useful. The Porsche render is my proof."],
        ["h2", "Scene, materials, atmosphere"],
        ["p", "I built a custom architectural environment for depth and mood, authored car materials for realistic reflections and finishes, and tuned exposure, shadows, and environmental FX for a true cinematic look."],
        ["h2", "Camera through Sequencer"],
        ["p", "Camera work runs through Sequencer for smooth, dynamic motion, with a high-quality final render optimized for impact."]
      ]},
    { slug: "why-reuse-first", date: "2025-12", title: "Reuse before features",
      excerpt: "The one architectural habit behind every system on this site.",
      body: [
        ["p", "Before I add a feature, I ask whether the system can absorb the next ten like it without a rewrite."],
        ["p", "The Generic Enemy Class, the reusable Animation BP, the Blueprint-controllable decay material, the node-free cover system — they're all the same instinct: design the shape first, so content becomes parameters. It's the difference between a demo and an engine room."]
      ]}
  ];
  function post(slug) { for (var i = 0; i < blog.length; i++) if (blog[i].slug === slug) return blog[i]; return null; }

  var uses = [
    ["Engine", "Unreal Engine 5 — gameplay framework, Blueprints, C++, Niagara, MetaSounds, Sequencer, Nanite."],
    ["Languages", "C++ for gameplay systems; Blueprint visual scripting for fast iteration."],
    ["Version control", "Git & GitHub — branches, clean commits, no 'final_final_v2' folders."],
    ["Learning", "Project-driven, daily. Build the system games actually need, then refine."]
  ];

  var endorsements = [
    { quote: "Krish reaches for reusable architecture before features — the Generic Enemy Class is exactly how a gameplay programmer should think.", who: "On the combat prototype" },
    { quote: "The procedural decay material is genuinely production-minded: one material, every state, fully Blueprint-driven.", who: "On the decay system" },
    { quote: "Self-taught in two months and already shipping systems most juniors never attempt.", who: "On the journey" }
  ];

  var faq = [
    ["Who is Krish Gangani?", "A self-taught Unreal Engine 5 gameplay developer from Surat, India, building real-time gameplay systems in C++ and Blueprint."],
    ["What does he build?", "Modular Action RPG combat, an FPS horror prototype, a procedural decay material system, a procedural soft-cover system, and cinematic renders — all in UE5."],
    ["How do I reach him?", "Email thekrishgangani@gmail.com or call +91 9773120553. He replies within 24 hours."],
    ["Is he available?", "Yes — open to junior / trainee gameplay-programmer roles and collaboration."]
  ];

  return {
    profile: profile, contact: contact, taglines: taglines, nav: nav, sitemap: sitemap,
    projects: projects, project: project, skills: skills, journey: journey, now: now, nowData: nowData,
    blog: blog, post: post, uses: uses, endorsements: endorsements, faq: faq
  };
})();
