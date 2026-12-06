(function () {
  var LEAF = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path fill="currentColor" d="M32 3c1.2 7 .4 11 2.2 15 6-4 12-4 16-1-4 6-5 11-3 16 6 1.5 10 6 12 12-8-.4-13 1.5-16 6 1.5 7 .5 12-2 18-5-6-9-8-15-8s-10 2-15 8c-2.5-6-3.5-11-2-18-3-4.5-8-6.4-16-6 2-6 6-10.5 12-12 2-5 1-10-3-16 4-3 10-3 16 1 1.8-4 1-8 2.2-15z"/></svg>';
  var MAPS = {
    ceremony: {
      es: "https://maps.google.com/maps?hl=es&q=Santuario%20Toyokuni%2C%20530%20Chaya-cho%2C%20Higashiyama-ku%2C%20Kyoto&z=16&output=embed",
      ja: "https://maps.google.com/maps?hl=ja&q=" + encodeURIComponent("豊国神社 京都市東山区茶屋町530") + "&z=16&output=embed"
    },
    banquet: {
      es: "https://maps.google.com/maps?hl=es&q=Kyo-ryori%20Tokanso%2C%20614%20Maruyama-cho%2C%20Higashiyama-ku%2C%20Kyoto&z=16&output=embed",
      ja: "https://maps.google.com/maps?hl=ja&q=" + encodeURIComponent("京料理 東観荘 京都市東山区円山町614") + "&z=16&output=embed"
    }
  };
  var SUPABASE_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/dist/umd/supabase.js";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lastResult = null;
  var clientPromise = null;

  document.documentElement.classList.add("js");

  function t(key) { return window.WeddingI18n.t(key); }

  function syncMaps(lang) {
    document.querySelectorAll("iframe[data-map]").forEach(function (frame) {
      var pack = MAPS[frame.getAttribute("data-map")];
      if (!pack) return;
      var src = pack[lang] || pack.es;
      if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
    });
  }

  function syncMenuLabel() {
    var btn = document.querySelector(".nav-toggle");
    if (!btn) return;
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
  }

  function refreshThanks() {
    var line = document.getElementById("thanks-line");
    if (!line || !lastResult) return;
    line.textContent = t(lastResult === "no" ? "okNo" : "okYes");
  }

  var daysEl = document.getElementById("cd-d");
  var hoursEl = document.getElementById("cd-h");
  var minsEl = document.getElementById("cd-m");
  var live = document.getElementById("cd-live");
  var counts = { d: 0, h: 0, m: 0, done: false };

  function ceremonyTime() {
    var raw = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.ceremonyAt) || "2027-11-28T11:30:00+09:00";
    var time = new Date(raw).getTime();
    return Number.isFinite(time) ? time : NaN;
  }

  function paintCountdown() {
    var target = ceremonyTime();
    if (!Number.isFinite(target)) return;
    var diff = target - Date.now();
    counts.done = diff <= 0;
    var rest = Math.max(0, diff);
    counts.d = Math.floor(rest / 86400000);
    rest -= counts.d * 86400000;
    counts.h = Math.floor(rest / 3600000);
    rest -= counts.h * 3600000;
    counts.m = Math.floor(rest / 60000);
    if (daysEl) daysEl.textContent = String(counts.d);
    if (hoursEl) hoursEl.textContent = String(counts.h).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(counts.m).padStart(2, "0");
  }

  function speakCountdown() {
    if (!live) return;
    live.textContent = counts.done
      ? t("cdDone")
      : t("cdLive").replace("{d}", counts.d).replace("{h}", counts.h).replace("{m}", counts.m);
  }

  function setupHeader() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    function solid() {
      if (!header) return;
      header.classList.toggle("is-solid", window.scrollY > 24);
    }
    solid();
    window.addEventListener("scroll", solid, { passive: true });
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        syncMenuLabel();
      });
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          syncMenuLabel();
        });
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          syncMenuLabel();
          toggle.focus();
        }
      });
    }
  }

  function setupLeaves() {
    var layer = document.querySelector(".leaves");
    if (!layer || reduce) return;
    for (var i = 0; i < 9; i += 1) {
      var leaf = document.createElement("span");
      leaf.className = "leaf";
      leaf.style.left = (4 + Math.random() * 90) + "%";
      leaf.style.fontSize = (14 + Math.random() * 16) + "px";
      leaf.style.opacity = String(0.35 + Math.random() * 0.4);
      leaf.style.animationDuration = (16 + Math.random() * 14) + "s";
      leaf.style.animationDelay = (-Math.random() * 18) + "s";
      leaf.innerHTML = LEAF;
      layer.appendChild(leaf);
    }
  }

  function setupParallax() {
    var img = document.querySelector(".hero-media img");
    if (!img || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    var ticking = false;
    function draw() {
      var y = Math.min(window.scrollY, 700);
      img.style.transform = "translate3d(0, " + (y * 0.12) + "px, 0) scale(1.08)";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(draw);
    }, { passive: true });
    draw();
  }

  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function setupFaq() {
    document.querySelectorAll(".faq-item button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        if (panel) panel.hidden = open;
      });
    });
  }

  function setupLightbox() {
    var dialog = document.getElementById("lightbox");
    var img = document.getElementById("lb-img");
    var cap = document.getElementById("lb-cap");
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".shot"));
    if (!dialog || !img || !buttons.length) return;
    var index = 0;

    function show(i) {
      index = (i + buttons.length) % buttons.length;
      var source = buttons[index].querySelector("img");
      var caption = buttons[index].closest("figure").querySelector("figcaption");
      img.src = source.currentSrc || source.src;
      img.alt = source.alt;
      cap.textContent = caption ? caption.textContent : "";
      if (!dialog.open) dialog.showModal();
    }

    buttons.forEach(function (btn, i) {
      btn.addEventListener("click", function () { show(i); });
    });
    document.getElementById("lb-prev").addEventListener("click", function () { show(index - 1); });
    document.getElementById("lb-next").addEventListener("click", function () { show(index + 1); });
    document.getElementById("lb-close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); show(index + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); show(index - 1); }
    });
    document.addEventListener("wedding:lang", function () {
      if (!dialog.open) return;
      var source = buttons[index].querySelector("img");
      var caption = buttons[index].closest("figure").querySelector("figcaption");
      img.alt = source.alt;
      cap.textContent = caption ? caption.textContent : "";
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error("script")); };
      document.head.appendChild(script);
    });
  }

  function getClient() {
    if (!window.weddingIsConfigured()) return Promise.resolve(null);
    if (!clientPromise) {
      clientPromise = loadScript(SUPABASE_URL).then(function () {
        if (!window.supabase || !window.supabase.createClient) throw new Error("sdk");
        var cfg = window.WEDDING_CONFIG;
        return window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
          }
        });
      }).catch(function (err) {
        clientPromise = null;
        throw err;
      });
    }
    return clientPromise;
  }

  function setupForm() {
    var form = document.getElementById("rsvp-form");
    if (!form) return;
    var note = document.getElementById("config-note");
    var error = document.getElementById("form-error");
    var thanks = document.getElementById("thanks");
    var extras = document.querySelectorAll(".attend-only");
    var configured = window.weddingIsConfigured();
    if (note) note.hidden = configured;

    function attendance() {
      var chosen = form.querySelector("input[name='asistira']:checked");
      return chosen ? chosen.value : "";
    }

    function toggleExtras() {
      var hide = attendance() === "no";
      extras.forEach(function (el) { el.hidden = hide; });
    }

    form.addEventListener("change", toggleExtras);

    function mark(id, bad) {
      var field = document.getElementById(id);
      if (!field) return;
      field.classList.toggle("invalid", bad);
      field.setAttribute("aria-invalid", bad ? "true" : "false");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (error) {
        error.hidden = true;
        error.textContent = "";
      }
      ["name", "email"].forEach(function (id) { mark(id, false); });
      var attend = attendance();
      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var badName = name.length < 2;
      var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var badAttend = attend !== "yes" && attend !== "no";
      mark("name", badName);
      mark("email", badEmail);
      if (badName || badEmail || badAttend) {
        if (error) {
          error.hidden = false;
          error.textContent = t("errForm");
          error.focus();
        }
        return;
      }

      var honeypot = document.getElementById("company").value.trim();
      if (honeypot) {
        showThanks(attend);
        return;
      }

      if (!configured) {
        if (note) {
          note.hidden = false;
          note.focus();
        }
        return;
      }

      var button = form.querySelector("button[type='submit']");
      var coming = attend === "yes";
      var guests = coming ? Math.max(1, Math.min(10, Number(document.getElementById("guests").value) || 1)) : 0;
      var pais = document.getElementById("pais").value.trim().slice(0, 80);
      var payload = {
        nombre: name.slice(0, 160),
        email: email.slice(0, 200),
        pais: pais || null,
        num_asistentes: guests,
        restricciones: coming ? (document.getElementById("diet").value.trim().slice(0, 500) || null) : null,
        alergias: coming ? (document.getElementById("allergy").value.trim().slice(0, 500) || null) : null,
        necesidades: coming ? (document.getElementById("needs").value.trim().slice(0, 500) || null) : null,
        asistira: coming,
        mensaje: document.getElementById("message").value.trim().slice(0, 1000) || null
      };

      button.disabled = true;
      button.textContent = t("sending");
      getClient().then(function (client) {
        if (!client) throw new Error("config");
        return client.from("rsvps").insert(payload, { returning: "minimal" });
      }).then(function (result) {
        if (result && result.error) throw result.error;
        showThanks(attend);
      }).catch(function () {
        if (error) {
          error.hidden = false;
          error.textContent = t("errNet");
          error.focus();
        }
      }).finally(function () {
        button.disabled = false;
        button.textContent = t("ctaRsvp");
      });
    });

    function showThanks(attend) {
      lastResult = attend === "no" ? "no" : "yes";
      form.hidden = true;
      if (note) note.hidden = true;
      if (thanks) {
        thanks.hidden = false;
        refreshThanks();
        thanks.focus();
      }
    }
  }

  document.addEventListener("wedding:lang", function (event) {
    syncMaps(event.detail.lang);
    syncMenuLabel();
    refreshThanks();
    speakCountdown();
  });

  window.WeddingI18n.init();
  setupHeader();
  setupLeaves();
  setupParallax();
  setupReveal();
  setupFaq();
  setupLightbox();
  setupForm();
  paintCountdown();
  speakCountdown();
  window.setInterval(paintCountdown, 1000);
  window.setInterval(speakCountdown, 60000);
})();
