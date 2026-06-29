/* ===================================================================
   KG // LUMEN — WARM AUDIO ENGINE (§15, §28)
   Web Audio synthesis: soft felt-piano notes, gentle wood taps, glass
   chimes, warm confirm swells, a soft error "thunk", over a cozy ambient
   bed. No audio files → no 404s. Muted by default; unlocks on gesture.
   =================================================================== */
window.KG = window.KG || {};

KG.audio = (function () {
  "use strict";

  var ctx = null, master = null, music = null, sfxBus = null, analyser = null, noiseBuf = null;
  var supported = true, musicTimer = null, musicNodes = [], lastHover = 0;

  function now() { return ctx ? ctx.currentTime : 0; }
  function jitter() { return 0.985 + Math.random() * 0.03; }

  function init() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { supported = false; return false; }
    try {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = KG.store.get("muted") ? 0 : KG.store.get("volume");
      analyser = ctx.createAnalyser(); analyser.fftSize = 64;
      master.connect(analyser); analyser.connect(ctx.destination);
      sfxBus = ctx.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(master);
      music = ctx.createGain(); music.gain.value = 0; music.connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { supported = false; return false; }
    return true;
  }

  function unlock() {
    if (!init()) return;
    if (ctx.state === "suspended") { try { ctx.resume(); } catch (e) {} }
    KG.store.set("audioUnlocked", true);
    if (!KG.store.get("muted")) startMusic();
  }

  // soft sine voice with felt attack + long gentle release
  function note(freq, t0, dur, peak, type) {
    var o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = type || "sine"; o.frequency.value = freq;
    lp.type = "lowpass"; lp.frequency.value = 2600;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(lp); lp.connect(g); g.connect(sfxBus);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function woodTap(t0, peak) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 4;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
    src.connect(bp); bp.connect(g); g.connect(sfxBus);
    src.start(t0); src.stop(t0 + 0.12);
  }
  function paperSlide(t0, peak) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var bp = ctx.createBiquadFilter(); bp.type = "highpass"; bp.frequency.setValueAtTime(2000, t0);
    bp.frequency.exponentialRampToValueAtTime(6000, t0 + 0.25);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
    src.connect(bp); bp.connect(g); g.connect(sfxBus);
    src.start(t0); src.stop(t0 + 0.34);
  }

  function duck(ms) {
    if (!music || KG.store.get("muted")) return;
    var t = now(), base = 0.14 * KG.store.get("volume");
    try {
      music.gain.cancelScheduledValues(t);
      music.gain.setValueAtTime(Math.max(0.0001, music.gain.value), t);
      music.gain.linearRampToValueAtTime(base * 0.4, t + 0.06);
      music.gain.linearRampToValueAtTime(base, t + (ms || 400) / 1000);
    } catch (e) {}
  }

  var sfx = {
    hover: function () { note(880 * jitter(), now(), 0.16, 0.05, "sine"); },
    move:  function () { note(660 * jitter(), now(), 0.14, 0.04, "sine"); },
    tap:   function () { woodTap(now(), 0.16); note(520 * jitter(), now(), 0.12, 0.05); },
    select:function () { var t = now(); note(587, t, 0.2, 0.07); note(880, t + 0.04, 0.22, 0.05); },
    confirm: function () { var t = now(), j = jitter(); note(523 * j, t, 0.5, 0.08); note(659 * j, t + 0.07, 0.5, 0.07);
      note(784 * j, t + 0.14, 0.6, 0.06); duck(420); },
    chime: function () { var t = now(); note(1047, t, 0.7, 0.05); note(1568, t + 0.05, 0.7, 0.035); duck(400); },
    open:  function () { paperSlide(now(), 0.06); note(440, now(), 0.3, 0.04); },
    close: function () { var t = now(); note(392, t, 0.26, 0.05); note(294, t + 0.06, 0.3, 0.04); },
    toggle:function () { woodTap(now(), 0.12); note(700 * jitter(), now(), 0.1, 0.05); },
    error: function () { var t = now(); note(196, t, 0.3, 0.07, "triangle"); note(165, t + 0.05, 0.34, 0.06, "triangle"); duck(420); },
    theme: function () { var t = now(); note(659, t, 0.4, 0.05); note(988, t + 0.08, 0.5, 0.04); }
  };
  sfx.click = sfx.tap; sfx.back = sfx.close; sfx.success = sfx.confirm;

  function play(name, opts) {
    if (!supported || !ctx || KG.store.get("muted") || !KG.store.get("audioUnlocked")) return;
    if (ctx.state === "suspended") { try { ctx.resume(); } catch (e) {} }
    if (name === "hover" || name === "move") { var t = Date.now(); if (t - lastHover < 70) return; lastHover = t; }
    var fn = sfx[name]; if (fn) { try { fn(opts || {}); } catch (e) {} }
  }

  // warm ambient bed: soft chord pad + slow filter drift + occasional felt notes
  function startMusic() {
    if (!ctx || musicNodes.length) return;
    var t = now();
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520; lp.Q.value = 0.5; lp.connect(music);
    var lfo = ctx.createOscillator(); lfo.frequency.value = 0.04;
    var lfoG = ctx.createGain(); lfoG.gain.value = 180; lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start(); musicNodes.push(lfo);
    [130.81, 196, 246.94, 329.63].forEach(function (f, i) {
      var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * (1 + (i % 2 ? 0.003 : -0.003));
      var g = ctx.createGain(); g.gain.value = 0.05; o.connect(g); g.connect(lp); o.start(t); musicNodes.push(o);
    });
    music.gain.setValueAtTime(0.0001, t);
    music.gain.exponentialRampToValueAtTime(0.14 * KG.store.get("volume"), t + 1.4);
    var scale = [392, 440, 523.25, 587.33, 659.25];
    (function loop() {
      if (KG.store.get("muted")) { musicTimer = setTimeout(loop, 2000); return; }
      if (Math.random() < 0.6) {
        var f = scale[Math.floor(Math.random() * scale.length)], nt = now();
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, nt); g.gain.linearRampToValueAtTime(0.035 * KG.store.get("volume"), nt + 0.1);
        g.gain.exponentialRampToValueAtTime(0.0001, nt + 2.2);
        o.connect(g); g.connect(music); o.start(nt); o.stop(nt + 2.3);
      }
      musicTimer = setTimeout(loop, 2200 + Math.random() * 1600);
    })();
  }
  function stopMusic() {
    if (musicTimer) { clearTimeout(musicTimer); musicTimer = null; }
    if (music && ctx) { try { music.gain.linearRampToValueAtTime(0.0001, now() + 0.3); } catch (e) {} }
    musicNodes.forEach(function (n) { try { n.stop(); } catch (e) {} }); musicNodes = [];
  }

  function setMuted(m) {
    KG.store.setMuted(m);
    if (!ctx) return;
    try { var t = now(); master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), t);
      master.gain.linearRampToValueAtTime(m ? 0.0001 : KG.store.get("volume"), t + 0.3); } catch (e) {}
    if (m) stopMusic(); else if (KG.store.get("audioUnlocked")) startMusic();
  }
  function setVolume(v) { KG.store.setVolume(v); if (ctx && !KG.store.get("muted")) { try { master.gain.value = v; } catch (e) {} } }
  function getAnalyser() { return analyser; }
  function isSupported() { return supported; }

  return { init: init, unlock: unlock, play: play, setMuted: setMuted, setVolume: setVolume,
    startMusic: startMusic, stopMusic: stopMusic, getAnalyser: getAnalyser, isSupported: isSupported };
})();
