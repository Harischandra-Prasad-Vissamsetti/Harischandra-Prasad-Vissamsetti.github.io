/* ==========================================================================
   Portfolio logic. You normally never need to edit this file:
   all content lives in js/data/*.js.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.PORTFOLIO;
  if (!D || !D.profile) {
    console.error("Portfolio data is missing. Check the <script> tags in index.html.");
    return;
  }
  var profile = D.profile;
  var skills = D.skills || [];
  var education = D.education || [];
  var projects = D.projects || [];
  var internships = D.internships || [];
  var certificates = D.certificates || [];
  var achievements = D.achievements || [];
  var site = profile.site || {};
  var links = profile.links || {};

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function h(tag, props) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") node.className = v;
      else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }
  function append(node, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(node, c); }); return; }
    node.appendChild(typeof child === "object" ? child : document.createTextNode(String(child)));
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function unique(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, D);
  }

  /* ---------- Icons (inline, no external library) ---------- */
  var ICONS = {
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    "bar-chart": '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    "git-branch": '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    calendar: '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    notebook: '<path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'
  };
  function icon(name) {
    var t = document.createElement("template");
    t.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || ICONS.folder) + "</svg>";
    return t.content.firstChild;
  }

  /* ---------- Toast ---------- */
  var toastEl = $("#toast");
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 4200);
  }

  /* ---------- URL checks ---------- */
  function isUrl(u) { return typeof u === "string" && /^https?:\/\/\S+$/i.test(u.trim()); }
  function isEmail(e) { return typeof e === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim()); }

    /* Email buttons open a compose window in the browser (Gmail by default). */
  function emailMode() {
    var m = String(profile.emailCompose || "gmail").toLowerCase();
    return (m === "outlook" || m === "mailto") ? m : "gmail";
  }
  function composeUrl(address, subject, body) {
    var to = encodeURIComponent(address);
    var su = encodeURIComponent(subject || profile.emailSubject || "Portfolio enquiry");
    var bd = body ? "&body=" + encodeURIComponent(body) : "";
    if (emailMode() === "outlook") return "https://outlook.live.com/mail/0/deeplink/compose?to=" + to + "&subject=" + su + bd;
    if (emailMode() === "mailto") return "mailto:" + address + "?subject=" + su + bd;
    return "https://mail.google.com/mail/?view=cm&fs=1&to=" + to + "&su=" + su + bd;
  }
  function emailInNewTab() { return emailMode() !== "mailto"; }

  /* A link that really opens when configured, and explains itself when it is not. */
  function linkOrNotice(opts) {
    // opts: { url, label, cls, iconName, notice, mailto }
    var inner = [opts.iconName ? icon(opts.iconName) : null, opts.label];
    if (opts.ok) {
      return h("a", { class: opts.cls, href: opts.url, target: opts.mailto ? null : "_blank", rel: opts.mailto ? null : "noopener noreferrer" }, inner);
    }
    return h("button", {
      type: "button", class: opts.cls, "aria-disabled": "true",
      onclick: function () { toast(opts.notice); }
    }, inner);
  }
  function socialItem(kind, cls) {
    if (kind === "linkedin") {
      return linkOrNotice({ ok: isUrl(links.linkedin), url: links.linkedin, label: "LinkedIn", cls: cls, iconName: "linkedin", notice: "The LinkedIn link has not been added yet." });
    }
    if (kind === "github") {
      return linkOrNotice({ ok: isUrl(links.github), url: links.github, label: "GitHub", cls: cls, iconName: "github", notice: "The GitHub link has not been added yet." });
    }
    return linkOrNotice({ ok: isEmail(links.email), url: composeUrl((links.email || "").trim()), mailto: !emailInNewTab(), label: "Email", cls: cls, iconName: "mail", notice: "The email address has not been added yet." });
  }

  /* ---------- Data binding for simple text ---------- */
  $$("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (typeof v === "string" && v) el.textContent = v;
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  var themeBtn = $("#theme-toggle");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    clear(themeBtn);
    themeBtn.appendChild(icon(t === "dark" ? "sun" : "moon"));
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0a1226" : "#f4f7fd");
  }
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage may be blocked */ }
  });

  /* ---------- Navigation ---------- */
  var nav = $("#site-nav");
  var navToggle = $("#nav-toggle");
  function setNav(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    clear(navToggle);
    navToggle.appendChild(icon(open ? "x" : "menu"));
  }
  setNav(false);
  navToggle.addEventListener("click", function () { setNav(!nav.classList.contains("is-open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); }
  });

  var header = $("#site-header");
  var toTop = $("#to-top");
  toTop.appendChild(icon("arrow-up"));
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    toTop.hidden = window.scrollY < 700;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the nav link of the section in view
  var navLinks = $$(".nav__link");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Placeholders and images ---------- */
  function placeholder(iconName, text) {
    return h("div", { class: "ph" }, icon(iconName), h("span", null, text));
  }
  function image(src, alt, fallback) {
    var img = h("img", { src: src, alt: alt || "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", function () { if (img.parentNode) img.parentNode.replaceChild(fallback(), img); });
    return img;
  }
  function placeholderChip(item) {
    return item.placeholder && site.showPlaceholderBadges !== false ? h("span", { class: "chip chip--placeholder" }, "Placeholder") : null;
  }

  /* ---------- Dialog helpers ---------- */
  function openDialog(d) {
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  function closeDialog(d) {
    if (typeof d.close === "function") d.close(); else d.removeAttribute("open");
  }
  $$("dialog").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) closeDialog(d); });
  });
  function closeButton(d) {
    return h("button", { type: "button", class: "icon-btn modal__close", "aria-label": "Close", onclick: function () { closeDialog(d); } }, icon("x"));
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    var portrait = $("#portrait");
    clear(portrait);
    var initialsPh = function () {
      return h("div", { class: "ph", role: "img", "aria-label": "Profile photo placeholder" },
        h("span", { class: "portrait__initials" }, profile.initials || "HV"));
    };
    portrait.appendChild(profile.photo ? image(profile.photo, profile.photoAlt, initialsPh) : initialsPh());

    // Small round logo in the header: uses profile.avatar, or the main photo if no avatar is set.
    var avatar = profile.avatar || profile.photo;
    var mark = $(".brand__mark");
    if (avatar && mark) {
      clear(mark);
      mark.appendChild(image(avatar, "", function () { return document.createTextNode(profile.initials || "HV"); }));
      mark.classList.add("brand__mark--photo");
    }

    var soc = $("#hero-social");
    ["linkedin", "github"].forEach(function (k) { soc.appendChild(socialItem(k, "social__link")); });

    var list = $("#hero-highlights");
    (profile.heroHighlights || []).forEach(function (hl) {
      list.appendChild(h("li", { class: "highlight" }, icon(hl.icon || "award"),
        h("div", null, h("span", { class: "highlight__value" }, hl.value), h("span", { class: "highlight__label" }, hl.label))));
    });
  }

  /* ---------- About ---------- */
  function renderAbout() {
    var about = profile.about || {};
    var body = $("#about-body");
    body.appendChild(h("div", { class: "about__text" }, (about.paragraphs || []).map(function (t) { return h("p", null, t); })));
    body.appendChild(h("div", { class: "facts" }, (about.facts || []).map(function (f) {
      return h("div", { class: "fact" }, icon(f.icon || "award"), h("div", null, h("span", { class: "fact__label" }, f.label), h("span", { class: "fact__value" }, f.value)));
    })));
  }

  /* ---------- Education ---------- */
  function renderEducation() {
    var list = $("#education-list");
    education.forEach(function (e) {
      var when = [e.period, e.year && !e.period ? e.year : (e.year && e.period ? "completed " + e.year : "")].filter(Boolean).join(", ");
      var lines = [e.institution, e.university, e.location].filter(Boolean).join(", ");
      list.appendChild(h("li", { class: "card edu", "aria-labelledby": "ed-" + e.id },
        h("div", { class: "card__body" },
          h("div", { class: "chips" }, e.level ? h("span", { class: "chip chip--accent" }, e.level) : null, placeholderChip(e)),
          h("h3", { class: "card__title", id: "ed-" + e.id }, e.degree + (e.field ? " in " + e.field : "")),
          lines ? h("p", { class: "edu__where" }, lines) : null,
          (when || e.grade) ? h("p", { class: "edu__meta" }, [when ? h("span", null, icon("calendar"), when) : null, e.grade ? h("span", null, icon("award"), e.grade) : null]) : null,
          (e.details && e.details.length) ? h("ul", { class: "features" }, e.details.map(function (d) { return h("li", null, d); })) : null)));
    });
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    var grid = $("#skills-grid");
    skills.forEach(function (g) {
      grid.appendChild(h("section", { class: "skill-group", "aria-labelledby": "sg-" + g.id },
        h("div", { class: "skill-group__head" }, h("span", { class: "skill-group__icon" }, icon(g.icon)), h("h3", { id: "sg-" + g.id }, g.title)),
        h("ul", { class: "skill-list" }, (g.items || []).map(function (s) { return h("li", { class: "skill" }, icon(s.icon), s.name); }))));
    });
  }

  /* ---------- Filters (shared by projects and certificates) ---------- */
  function buildFilters(container, categories, onChange) {
    clear(container);
    if (categories.length < 2) { container.hidden = true; return function () {}; }
    var buttons = ["All"].concat(categories).map(function (c) {
      var b = h("button", { type: "button", class: "filter", "aria-pressed": c === "All" ? "true" : "false" }, c);
      b.addEventListener("click", function () {
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        onChange(c);
      });
      container.appendChild(b);
      return b;
    });
    return function () {};
  }

  /* ---------- Projects ---------- */
  var projState = { filter: "All", expanded: false };
  function repoButton(p, cls) {
    return linkOrNotice({
      ok: isUrl(p.repoUrl), url: p.repoUrl, label: "GitHub Repository", cls: cls, iconName: "github",
      notice: "The repository link for this project has not been added yet."
    });
  }
  function metricList(list) {
    return h("ul", { class: "metrics" }, list.map(function (m) {
      return h("li", null, h("span", { class: "metric__value" }, m.value), h("span", { class: "metric__label" }, m.label));
    }));
  }
  function projectCard(p) {
    var media = h("div", { class: "card__media" },
      p.image ? image(p.image, p.imageAlt || p.title + " screenshot", function () { return placeholder("image", "Screenshot coming soon"); })
              : placeholder("image", "Screenshot coming soon"));
    var metrics = (p.metrics && p.metrics.length)
      ? metricList(p.metrics)
      : null;
    return h("article", { class: "card project-card", "aria-labelledby": "pc-" + p.id },
      media,
      h("div", { class: "card__body" },
        h("div", { class: "chips" }, (p.categories || []).map(function (c) { return h("span", { class: "chip chip--accent" }, c); })),
        h("h3", { class: "card__title", id: "pc-" + p.id }, p.title),
        h("p", { class: "card__text" }, p.summary),
        metrics,
        h("ul", { class: "chips", "aria-label": "Technologies used" }, (p.technologies || []).map(function (t) { return h("li", { class: "chip" }, t); })),
        h("div", null, h("p", { class: "modal__label" }, "Key features"),
          h("ul", { class: "features" }, (p.features || []).map(function (f) { return h("li", null, f); }))),
        h("div", { class: "card__actions" },
          h("button", { type: "button", class: "btn btn--primary btn--sm", onclick: function () { openProject(p); } }, icon("folder"), "View Project"),
          repoButton(p, "btn btn--ghost btn--sm"))));
  }
  function renderProjects() {
    var filters = $("#project-filters");
    var grid = $("#project-grid");
    var more = $("#project-more");
    var count = $("#project-count");
    var perPage = site.initialProjectsVisible || 6;

    function draw() {
      var list = projState.filter === "All" ? projects : projects.filter(function (p) { return (p.categories || []).indexOf(projState.filter) > -1; });
      var shown = projState.expanded ? list : list.slice(0, perPage);
      clear(grid); clear(more);
      shown.forEach(function (p) { grid.appendChild(projectCard(p)); });
      count.textContent = list.length
        ? "Showing " + shown.length + " of " + list.length + (list.length === 1 ? " project" : " projects")
        : "No projects in this category yet.";

      if (list.length > perPage && !projState.expanded) {
        more.appendChild(h("button", { type: "button", class: "btn btn--ghost", onclick: function () { projState.expanded = true; draw(); } },
          "View More Projects (" + (list.length - perPage) + " more)"));
      } else if (list.length > perPage && projState.expanded) {
        more.appendChild(h("button", { type: "button", class: "btn btn--ghost", onclick: function () { projState.expanded = false; draw(); $("#projects").scrollIntoView(); } }, "Show Fewer Projects"));
      } else {
        // Everything is already visible: send visitors to the full list on GitHub.
        var repos = isUrl(links.github) ? links.github.replace(/\/+$/, "") + "?tab=repositories" : "";
        more.appendChild(linkOrNotice({
          ok: !!repos, url: repos, label: "View More Projects on GitHub", cls: "btn btn--ghost", iconName: "github",
          notice: "The GitHub link has not been added yet."
        }));
      }
    }
    buildFilters(filters, unique(projects.reduce(function (a, p) { return a.concat(p.categories || []); }, [])), function (c) {
      projState.filter = c; projState.expanded = false; draw();
    });
    draw();
  }
  function openProject(p) {
    var dlg = $("#project-dialog");
    var m = $("#project-modal");
    clear(m);
    m.appendChild(closeButton(dlg));
    m.appendChild(h("div", { class: "modal__media" },
      p.image ? image(p.image, p.imageAlt || p.title + " screenshot", function () { return placeholder("image", "Screenshot coming soon"); })
              : placeholder("image", "Screenshot coming soon")));
    m.appendChild(h("div", { class: "modal__body" },
      h("div", { class: "chips" }, (p.categories || []).map(function (c) { return h("span", { class: "chip chip--accent" }, c); })),
      h("h3", { id: "pd-title" }, p.title),
      h("p", null, p.description || p.summary),
      (p.metrics && p.metrics.length) ? metricList(p.metrics) : null,
      h("div", null, h("p", { class: "modal__label" }, "Technologies"),
        h("ul", { class: "chips" }, (p.technologies || []).map(function (t) { return h("li", { class: "chip" }, t); }))),
      h("div", null, h("p", { class: "modal__label" }, "Key features"),
        h("ul", { class: "features" }, (p.features || []).map(function (f) { return h("li", null, f); }))),
      h("div", { class: "modal__actions" },
        repoButton(p, "btn btn--primary"),
        isUrl(p.demoUrl) ? h("a", { class: "btn btn--ghost", href: p.demoUrl, target: "_blank", rel: "noopener noreferrer" }, icon("external-link"), "Live Demo") : null)));
    openDialog(dlg);
  }

  /* ---------- Lightbox ---------- */
  var lb = { items: [], index: 0 };
  function openLightbox(items, index) {
    lb.items = items; lb.index = index;
    drawLightbox();
    openDialog($("#lightbox"));
  }
  function drawLightbox() {
    var dlg = $("#lightbox");
    var body = $("#lightbox-body");
    var it = lb.items[lb.index];
    clear(body);
    body.appendChild(closeButton(dlg));
    var stage = h("div", { class: "lightbox__stage" },
      it.src ? image(it.src, it.alt, function () { return placeholder("award", "Certificate image coming soon"); })
             : placeholder("award", "Certificate image coming soon"));
    if (lb.items.length > 1) {
      stage.appendChild(h("button", { type: "button", class: "icon-btn lightbox__nav lightbox__nav--prev", "aria-label": "Previous image", onclick: function () { stepLightbox(-1); } }, icon("chevron-left")));
      stage.appendChild(h("button", { type: "button", class: "icon-btn lightbox__nav lightbox__nav--next", "aria-label": "Next image", onclick: function () { stepLightbox(1); } }, icon("chevron-right")));
    }
    body.appendChild(stage);
    body.appendChild(h("p", { class: "lightbox__cap" }, it.caption + (lb.items.length > 1 ? "  (" + (lb.index + 1) + " of " + lb.items.length + ")" : "")));
  }
  function stepLightbox(d) {
    lb.index = (lb.index + d + lb.items.length) % lb.items.length;
    drawLightbox();
  }
  $("#lightbox").addEventListener("keydown", function (e) {
    if (lb.items.length < 2) return;
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------- Internship ---------- */
  function renderInternships() {
    var list = $("#internship-list");
    internships.forEach(function (it) {
      var thumb = h("div", { class: "cert-thumb" },
        h("button", { type: "button", class: "thumb-btn", "aria-label": "View internship certificate",
          onclick: function () { openLightbox([{ src: it.certificateImage, alt: it.certificateAlt || it.title, caption: it.title + ": certificate" }], 0); } },
          it.certificateImage ? image(it.certificateImage, it.certificateAlt || "", function () { return placeholder("award", "Certificate image coming soon"); })
                              : placeholder("award", "Certificate image coming soon")),
        h("p", { class: "thumb-caption" }, "Select to enlarge"));
      list.appendChild(h("li", { class: "internship" },
        h("div", null,
          h("p", { class: "internship__period" }, icon("calendar"), it.period + (it.mode ? " (" + it.mode + ")" : "")),
          h("h3", null, it.title),
          h("p", { class: "internship__org" }, it.organization),
          h("p", { class: "internship__summary" }, it.summary),
          h("div", { class: "internship__learn" }, h("h4", null, "What I worked with"),
            h("ul", { class: "chips" }, (it.learning || []).map(function (l) { return h("li", { class: "chip" }, l); })))),
        thumb));
    });
  }

  /* ---------- Certificates ---------- */
  var certFilter = "All";
  function visibleCerts() {
    return certFilter === "All" ? certificates : certificates.filter(function (c) { return c.category === certFilter; });
  }
  function certCard(c, idx) {
    var items = visibleCerts();
    var open = function () {
      openLightbox(items.map(function (x) { return { src: x.image, alt: x.title, caption: x.title + (x.issuer ? ", " + x.issuer : "") }; }), idx);
    };
    var meta = [];
    if (c.date) meta.push(h("p", null, h("strong", null, "Completed: "), c.date));
    if (c.credentialId) meta.push(h("p", { class: "cert__id" }, h("strong", null, "Credential ID: "), c.credentialId));
    return h("article", { class: "card cert", "aria-labelledby": "ct-" + c.id },
      h("div", { class: "card__media" },
        h("button", { type: "button", class: "thumb-btn", "aria-label": "View certificate: " + c.title, onclick: open },
          c.image ? image(c.image, "", function () { return placeholder("award", "Certificate image coming soon"); })
                  : placeholder("award", "Certificate image coming soon"))),
      h("div", { class: "card__body" },
        h("div", { class: "chips" }, h("span", { class: "chip chip--accent" }, c.category), placeholderChip(c)),
        h("h3", { class: "card__title", id: "ct-" + c.id }, c.title),
        c.issuer ? h("p", { class: "cert__issuer" }, c.issuer) : null,
        meta.length ? h("div", { class: "cert__meta" }, meta) : null,
        h("div", { class: "card__actions" },
          h("button", { type: "button", class: "btn btn--primary btn--sm", onclick: open }, icon("award"), "View Certificate"),
          isUrl(c.verifyUrl) ? h("a", { class: "btn btn--ghost btn--sm", href: c.verifyUrl, target: "_blank", rel: "noopener noreferrer" }, icon("external-link"), "Verify") : null)));
  }
  function renderCerts() {
    var grid = $("#cert-grid");
    function draw() {
      clear(grid);
      visibleCerts().forEach(function (c, i) { grid.appendChild(certCard(c, i)); });
    }
    buildFilters($("#cert-filters"), unique(certificates.map(function (c) { return c.category; }).filter(Boolean)), function (c) { certFilter = c; draw(); });
    draw();
  }

  /* ---------- Achievements ---------- */
  function renderAchievements() {
    var grid = $("#ach-grid");
    achievements.forEach(function (a) {
      var meta = [a.event, a.date].filter(Boolean).join(", ");
      grid.appendChild(h("article", { class: "card ach", "aria-labelledby": "ac-" + a.id },
        h("span", { class: "ach__icon" }, icon(a.icon || "trophy")),
        h("div", { class: "chips" }, h("span", { class: "chip chip--accent" }, a.category), placeholderChip(a)),
        h("h3", { class: "card__title", id: "ac-" + a.id }, a.title),
        meta ? h("p", { class: "ach__meta" }, meta) : null,
        a.description ? h("p", { class: "card__text" }, a.description) : null));
    });
  }

  /* ---------- Resume ---------- */
  function initResume() {
    var r = profile.resume || {};
    var file = r.file || "";
    $$("[data-resume]").forEach(function (a) {
      a.setAttribute("href", file || "#resume");
      if (file) a.setAttribute("download", r.downloadName || "");
      a.prepend(icon("download"));
      a.addEventListener("click", function (e) {
        if (!file) { e.preventDefault(); toast("The resume has not been added yet."); return; }
        if (location.protocol === "http:" || location.protocol === "https:") {
          e.preventDefault();
          fetch(file, { method: "HEAD", cache: "no-cache" }).then(function (res) {
            if (!res.ok) { toast("The resume is not available yet. Please check back soon."); return; }
            var tmp = h("a", { href: file, download: r.downloadName || "" });
            document.body.appendChild(tmp); tmp.click(); document.body.removeChild(tmp);
          }).catch(function () { toast("Could not reach the resume file. Please try again."); });
        }
      });
    });
    var card = $("#resume-card");
    card.appendChild(h("div", { class: "resume__info" },
      h("span", { class: "resume__icon" }, icon("file-text")),
      h("div", null, h("h2", { id: "resume-title" }, "Resume"),
        h("p", null, "A one-page summary of my education, projects, internship and skills (PDF)." + (r.updated ? " Last updated " + r.updated + "." : "")))));
    var btn = h("a", { class: "btn btn--primary", href: file || "#resume", "data-resume-card": "" }, icon("download"), "Download Resume");
    if (file) btn.setAttribute("download", r.downloadName || "");
    btn.addEventListener("click", function (e) {
      // Reuse the same behavior as the other resume buttons.
      var first = $("[data-resume]");
      if (first) { e.preventDefault(); first.click(); }
    });
    card.appendChild(btn);
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    var list = $("#contact-list");
    var email = isEmail(links.email);
    [
      { kind: "email", label: "Email", value: email ? links.email.trim() : "your.email@example.com", ok: email, href: composeUrl((links.email || "").trim()), icon: "mail", notice: "The email address has not been added yet." },
      { kind: "linkedin", label: "LinkedIn", value: isUrl(links.linkedin) ? links.linkedin.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "") : "linkedin.com/in/your-handle", ok: isUrl(links.linkedin), href: links.linkedin, icon: "linkedin", notice: "The LinkedIn link has not been added yet." },
      { kind: "github", label: "GitHub", value: isUrl(links.github) ? links.github.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "") : "github.com/your-username", ok: isUrl(links.github), href: links.github, icon: "github", notice: "The GitHub link has not been added yet." }
    ].forEach(function (c) {
      var inner = [icon(c.icon), h("span", null, h("span", { class: "contact__label" }, c.label), h("span", { class: "contact__value" }, c.value))];
      list.appendChild(h("li", null, c.ok
        ? h("a", { class: "contact__item", href: c.href, target: (c.kind === "email" && !emailInNewTab()) ? null : "_blank", rel: (c.kind === "email" && !emailInNewTab()) ? null : "noopener noreferrer" }, inner)
        : h("button", { type: "button", class: "contact__item", "aria-disabled": "true", onclick: function () { toast(c.notice); } }, inner)));
    });

    var fs = $("#footer-social");
    ["linkedin", "github", "email"].forEach(function (k) { fs.appendChild(socialItem(k, "social__link")); });
  }

  function initForm() {
    var form = $("#contact-form");
    var status = $("#form-status");
    var submit = $("#cf-submit");
    var rules = {
      name: function (v) { return v.trim().length < 2 ? "Enter your name." : ""; },
      email: function (v) { return !v.trim() ? "Enter your email address." : (isEmail(v) ? "" : "Enter a valid email address, like name@example.com."); },
      subject: function (v) { return v.trim().length < 3 ? "Enter a subject of at least 3 characters." : ""; },
      message: function (v) { return v.trim().length < 10 ? "Enter a message of at least 10 characters." : ""; }
    };
    function check(name) {
      var input = form.elements[name];
      var msg = rules[name](input.value);
      $("#cf-" + name + "-err").textContent = msg;
      if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
      return !msg;
    }
    Object.keys(rules).forEach(function (n) {
      form.elements[n].addEventListener("blur", function () { check(n); });
      form.elements[n].addEventListener("input", function () { if (form.elements[n].getAttribute("aria-invalid")) check(n); });
    });
    function setStatus(msg, kind) { status.textContent = msg; status.className = "form__status" + (kind ? " is-" + kind : ""); }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      setStatus("");
      var firstBad = null;
      Object.keys(rules).forEach(function (n) { if (!check(n) && !firstBad) firstBad = form.elements[n]; });
      if (firstBad) { firstBad.focus(); setStatus("Fix the highlighted fields and send again.", "error"); return; }
      if (form.elements._gotcha.value) return; // spam bot

      var cfg = (profile.contact && profile.contact.form) || {};
      var data = {
        name: form.elements.name.value.trim(), email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(), message: form.elements.message.value.trim()
      };

      if (!isUrl(cfg.endpoint)) {
        // No service connected: be honest, and offer a real fallback.
        if (isEmail(links.email)) {
          setStatus("This form is not connected to a mail service, so nothing was sent. Opening a compose window with your message instead.", "error");
          var composeBody = data.message + "\n\nFrom: " + data.name + " (" + data.email + ")";
          var target = composeUrl(links.email.trim(), data.subject, composeBody);
          if (emailInNewTab()) window.open(target, "_blank"); else window.location.href = target;
        } else {
          setStatus("This form is not connected to a mail service yet, so your message was not sent. Please reach out on LinkedIn instead.", "error");
        }
        return;
      }

      var fd = new FormData(form);
      Object.keys(cfg.extraFields || {}).forEach(function (k) { fd.append(k, cfg.extraFields[k]); });
      submit.disabled = true; submit.textContent = "Sending...";
      fetch(cfg.endpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.reset();
          setStatus("Message sent. Thank you, I will reply by email.", "ok");
        })
        .catch(function () { setStatus("The message could not be sent. Please try again, or use the email or LinkedIn links.", "error"); })
        .then(function () { submit.disabled = false; submit.textContent = "Send message"; });
    });
  }


  /* Keep the full name on one line at every screen size and with any font. */
  var nameEl = $("#hero-title");
  function fitName() {
    nameEl.style.fontSize = "";
    var size = parseFloat(getComputedStyle(nameEl).fontSize);
    var guard = 0;
    while (nameEl.scrollWidth > nameEl.clientWidth + 1 && size > 14 && guard++ < 60) {
      size -= 1;
      nameEl.style.fontSize = size + "px";
    }
  }
  var fitTimer;
  window.addEventListener("resize", function () { clearTimeout(fitTimer); fitTimer = setTimeout(fitName, 80); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  window.addEventListener("load", fitName);
  fitName();

  /* ---------- Boot ---------- */
  renderHero();
  renderAbout();
  renderEducation();
  renderSkills();
  renderProjects();
  renderInternships();
  renderCerts();
  renderAchievements();
  initResume();
  renderContact();
  initForm();
})();
