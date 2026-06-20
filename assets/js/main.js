/* مطعم زاد النواخذة — main.js (vanilla, guarded) */
(function () {
  "use strict";
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------- Preloader (always resolves) ---------- */
  function hidePreloader() {
    var p = $("#preloader");
    if (!p) return;
    p.classList.add("hide");
    setTimeout(function () { if (p && p.parentNode) p.style.display = "none"; }, 650);
  }
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 1200); // safety fallback

  doc.addEventListener("DOMContentLoaded", function () {

    /* ---------- Arabic-Indic year ---------- */
    try {
      var y = new Date().getFullYear();
      var yEl = $("#year");
      if (yEl) yEl.textContent = y.toLocaleString("ar-EG", { useGrouping: false });
    } catch (e) {}

    /* ---------- Header scrolled state ---------- */
    var header = $("#header");
    function onScroll() {
      if (header) header.classList.toggle("scrolled", window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- Mobile menu ---------- */
    var burger = $("#burger"), menu = $("#mobileMenu"), mmClose = $("#mmClose");
    function openMenu() {
      if (!menu) return;
      menu.classList.add("open");
      if (burger) burger.setAttribute("aria-expanded", "true");
      doc.body.style.overflow = "hidden";
      var first = $("nav a", menu); if (first) first.focus();
    }
    function closeMenu() {
      if (!menu) return;
      menu.classList.remove("open");
      if (burger) { burger.setAttribute("aria-expanded", "false"); burger.focus(); }
      doc.body.style.overflow = "";
    }
    if (burger) burger.addEventListener("click", openMenu);
    if (mmClose) mmClose.addEventListener("click", closeMenu);
    if (menu) $$("nav a", menu).forEach(function (a) { a.addEventListener("click", closeMenu); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); closeLightbox(); }
    });

    /* ---------- Scroll reveal (IntersectionObserver + fallback) ---------- */
    var reveals = $$(".reveal");
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- Count-up ---------- */
    function countUp(el) {
      var target = parseFloat(el.getAttribute("data-countup"));
      var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce || isNaN(target)) { el.textContent = fmt(target, dec) + suffix; return; }
      var start = null, dur = 1300;
      function fmt(n, d) { return Number(n).toLocaleString("ar-EG", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false }); }
      function step(ts) {
        if (!start) start = ts;
        var prog = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - prog, 3);
        el.textContent = fmt(target * eased, dec) + suffix;
        if (prog < 1) requestAnimationFrame(step);
        else el.textContent = fmt(target, dec) + suffix;
      }
      requestAnimationFrame(step);
    }
    function fmt(n, d) { return Number(n).toLocaleString("ar-EG", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false }); }
    var counters = $$("[data-countup]");
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    } else { counters.forEach(countUp); }

    /* ---------- Bubbles ---------- */
    var bubbleBox = $("#bubbles");
    if (bubbleBox && !reduce) {
      var n = touch ? 9 : 16;
      for (var i = 0; i < n; i++) {
        var b = doc.createElement("span");
        b.className = "bub";
        var size = 4 + Math.random() * 16;
        b.style.width = size + "px";
        b.style.height = size + "px";
        b.style.insetInlineStart = (Math.random() * 100) + "%";
        b.style.animationDuration = (10 + Math.random() * 16) + "s";
        b.style.animationDelay = (-Math.random() * 18) + "s";
        bubbleBox.appendChild(b);
      }
    }

    /* ---------- Hero parallax (pointer + scroll), off on touch ---------- */
    if (!touch && !reduce) {
      var root = $("[data-parallax-root]");
      var layers = $$("[data-parallax]");
      var hero = $("#hero");
      if (hero) {
        hero.addEventListener("pointermove", function (e) {
          var r = hero.getBoundingClientRect();
          var dx = (e.clientX - r.left) / r.width - 0.5;
          var dy = (e.clientY - r.top) / r.height - 0.5;
          if (root) root.style.transform = "translate(" + (dx * -10) + "px," + (dy * -8) + "px)";
          layers.forEach(function (l) {
            var d = parseFloat(l.getAttribute("data-parallax")) || 0.05;
            l.style.transform = "translate(" + (dx * -200 * d) + "px," + (dy * -160 * d) + "px)";
          });
        });
        hero.addEventListener("pointerleave", function () {
          if (root) root.style.transform = "";
          layers.forEach(function (l) { l.style.transform = ""; });
        });
      }
    }

    /* ---------- Magnetic buttons ---------- */
    if (!touch && !reduce) {
      $$("[data-magnetic]").forEach(function (btn) {
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          var mx = (e.clientX - r.left - r.width / 2) * 0.25;
          var my = (e.clientY - r.top - r.height / 2) * 0.3;
          btn.style.setProperty("--mx", mx + "px");
          btn.style.setProperty("--my", my + "px");
        });
        btn.addEventListener("pointerleave", function () {
          btn.style.setProperty("--mx", "0px");
          btn.style.setProperty("--my", "0px");
        });
      });
    }

    /* ---------- FABs reveal ---------- */
    var fabs = $("#fabs");
    if (fabs) setTimeout(function () { fabs.classList.add("ready"); }, 700);

    /* ---------- Lightbox ---------- */
    var lb = $("#lightbox"), lbImg = $("#lbImg");
    var items = $$("#gallery-grid .gal-item");
    var sources = items.map(function (it) { return { src: it.getAttribute("data-src"), alt: ($("img", it) || {}).alt || "" }; });
    var current = 0, lastFocus = null;
    function openLightbox(idx) {
      if (!lb || !lbImg) return;
      current = idx; lastFocus = doc.activeElement;
      lbImg.src = sources[idx].src; lbImg.alt = sources[idx].alt;
      lb.classList.add("open"); doc.body.style.overflow = "hidden";
      var c = $("#lbClose"); if (c) c.focus();
    }
    function closeLightbox() {
      if (!lb || !lb.classList.contains("open")) return;
      lb.classList.remove("open"); doc.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    function nav(dir) {
      current = (current + dir + sources.length) % sources.length;
      if (lbImg) { lbImg.src = sources[current].src; lbImg.alt = sources[current].alt; }
    }
    items.forEach(function (it, idx) { it.addEventListener("click", function () { openLightbox(idx); }); });
    var lbc = $("#lbClose"), lbp = $("#lbPrev"), lbn = $("#lbNext");
    if (lbc) lbc.addEventListener("click", closeLightbox);
    if (lbp) lbp.addEventListener("click", function () { nav(1); });   // RTL: prev arrow → next visually
    if (lbn) lbn.addEventListener("click", function () { nav(-1); });
    if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    doc.addEventListener("keydown", function (e) {
      if (!lb || !lb.classList.contains("open")) return;
      if (e.key === "ArrowRight") nav(1);
      if (e.key === "ArrowLeft") nav(-1);
      if (e.key === "Escape") closeLightbox();
    });

    /* ---------- Reservation form → WhatsApp + localStorage + toast ---------- */
    var form = $("#reserveForm");
    function showToast(msg) {
      var t = $("#toast"), m = $("#toastMsg");
      if (!t) return;
      if (m && msg) m.textContent = msg;
      t.classList.add("show");
      setTimeout(function () { t.classList.remove("show"); }, 4000);
    }
    function setErr(id, msg) {
      var e = $('[data-err-for="' + id + '"]');
      if (e) e.textContent = msg || "";
      var inp = $("#" + id);
      if (inp) inp.setAttribute("aria-invalid", msg ? "true" : "false");
    }
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var name = $("#r-name"), phone = $("#r-phone");
        var ok = true;
        setErr("r-name", ""); setErr("r-phone", "");
        if (!name.value.trim()) { setErr("r-name", "الاسم مطلوب"); ok = false; }
        var pv = phone.value.replace(/\s|-/g, "");
        if (!pv) { setErr("r-phone", "رقم الجوال مطلوب"); ok = false; }
        else if (!/^(\+?9665|05)\d{7,9}$/.test(pv)) { setErr("r-phone", "أدخل رقم جوال سعودي صحيح"); ok = false; }
        if (!ok) { var bad = $('[aria-invalid="true"]'); if (bad) bad.focus(); return; }

        var guests = $("#r-guests").value;
        var dt = $("#r-date").value.trim();
        var note = $("#r-note").value.trim();

        var data = { name: name.value.trim(), phone: pv, guests: guests, datetime: dt, note: note, ts: Date.now() };
        try { localStorage.setItem("zn_reservation", JSON.stringify(data)); } catch (e) {}

        var msg = "السلام عليكم، أرغب بحجز طاولة في مطعم زاد النواخذة\n"
          + "• الاسم: " + data.name + "\n"
          + "• الجوال: " + data.phone + "\n"
          + "• عدد الضيوف: " + guests + "\n"
          + (dt ? "• الوقت: " + dt + "\n" : "")
          + (note ? "• ملاحظات: " + note + "\n" : "");
        var url = "https://wa.me/966557808883?text=" + encodeURIComponent(msg);

        showToast("تم تجهيز حجزك — يفتح واتساب الآن");
        form.reset();
        setTimeout(function () { window.open(url, "_blank", "noopener"); }, 600);
      });
    }
  });
})();
