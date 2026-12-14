/* =====================================================================
   MENU — the one list of every page on the site.

   Used by the homepage menu AND by the menu on every other page
   (the ☰ icon at the top left, next to the page title).

   Each line:  [ "Label", "link.html", indent ]
   indent: 0 = section, 1 = sub page, 2 = project
   Every line ends with a comma, except the very last one.
   ===================================================================== */

var MENU = [
  ["Graphic Design",           "graphic-design.html#iconoclast",   0],
  ["Iconoclast",               "graphic-design.html#iconoclast",   1],
  ["Zaha Hadid",               "graphic-design.html#zaha-hadid",   1],
  ["Code",                     "code.html#custom-collage",         0],
  ["Custom Collage",           "code.html#custom-collage",         1],
  ["Exquisite Corpse",         "code.html#exquisite-corpse",       1],
  ["The Five Stages of Grief", "code.html#five-stages-of-grief",   1],
  ["3D",                       "3d.html#room",                     0],
  ["Room",                     "3d.html#room",                     1],
  ["Sound & Video",            "sound-video.html#there-you-are",   0],
  ["There You Are",            "sound-video.html#there-you-are",   1],
  ["Melody Nelson",            "sound-video.html#melody-nelson",   1],
  ["Projects",                 "projects.html#heritage",           0],
  ["Heritage",                 "projects.html#heritage",           1],
  ["ineverseeyou",             "projects.html#ineverseeyou",       1],
  ["Juma",                     "projects.html#juma",               1],
  ["About",                    "about.html",                       0]
];

/* =====================================================================
   Menu for every page except the homepage: a ☰ icon at the top left,
   right before the page title (same place as on the homepage).
   Hover over it or click/tap it and the menu opens under the title.
   AMANDINE MANGON stays at the top right and goes home.
   (Nothing below here needs changing.)
   ===================================================================== */

(function () {
  function build() {
    if (document.body.classList.contains("home")) return;   // homepage has its own menu
    var nav = document.querySelector(".section-nav");
    if (!nav) return;

    var css = document.createElement("style");
    css.textContent =
      /* the title moves right to make room for the icon, like on the homepage */
      ".section-nav { left: calc(var(--pad-x, 30px) + 2.1em) !important; }" +
      ".side-menu-btn {" +
      "  position: fixed; z-index: 61; top: var(--pad-y, 30px); left: var(--pad-x, 30px);" +
      "  height: 1.25em; width: 1.05em; padding: 0; border: 0; background: none; cursor: pointer;" +
      "  display: flex; flex-direction: column; justify-content: center; gap: 0.155em;" +
      "}" +
      ".side-menu-btn::before { content: ''; position: absolute; inset: -12px; }" +
      ".side-menu-btn span { display: block; height: 0.17em; background: #000; }" +
      ".side-menu {" +
      "  position: fixed; z-index: 60; margin: 0; list-style: none; background: #fff;" +
      "  left: calc(var(--pad-x, 30px) + 2.1em); padding: 0.35em 1em 0.6em 0;" +
      "  max-height: calc(100vh - 6em); overflow-y: auto; scrollbar-width: none;" +
      "  opacity: 0; visibility: hidden;" +
      "  transition: opacity 0.3s ease, visibility 0s linear 0.3s;" +
      "}" +
      ".side-menu::-webkit-scrollbar { display: none; }" +
      ".side-menu.open { opacity: 1; visibility: visible; transition: opacity 0.3s ease, visibility 0s; }" +
      ".side-menu li { padding-left: calc(var(--depth, 0) * 1.35em); white-space: nowrap; }" +
      ".side-menu a { color: inherit; text-decoration: none; }" +
      ".side-menu a:hover, .side-menu a.here {" +
      "  text-decoration: underline; text-decoration-thickness: 0.09em; text-underline-offset: 0.18em;" +
      "}";
    document.head.appendChild(css);

    // the ☰ icon
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "side-menu-btn";
    btn.setAttribute("aria-label", "Menu");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = "<span></span><span></span><span></span>";
    document.body.appendChild(btn);

    // the menu
    var menu = document.createElement("ul");
    menu.className = "side-menu";
    menu.setAttribute("aria-label", "Menu");
    var links = MENU.map(function (m) {
      var li = document.createElement("li");
      li.style.setProperty("--depth", m[2]);
      var a = document.createElement("a");
      a.href = m[1];
      a.textContent = m[0];
      a.addEventListener("click", function () { close(true); });
      li.appendChild(a);
      menu.appendChild(li);
      return a;
    });
    document.body.appendChild(menu);

    // underline the page you're on
    function markHere() {
      var exact = null, exactDepth = -1, sameFile = null;
      links.forEach(function (a, i) {
        a.classList.remove("here");
        if (a.pathname !== location.pathname) return;
        if (!sameFile) sameFile = a;
        if (a.hash === location.hash && MENU[i][2] > exactDepth) { exact = a; exactDepth = MENU[i][2]; }
      });
      var here = exact || sameFile;
      if (here) here.classList.add("here");
    }
    markHere();
    window.addEventListener("hashchange", markHere);

    // the menu opens right under the title (and its tabs)
    function place() {
      menu.style.top = (nav.getBoundingClientRect().bottom + 2) + "px";
    }

    var timer = null;
    function open() {
      clearTimeout(timer);
      place();
      menu.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
    function close(now) {
      clearTimeout(timer);
      var shut = function () { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
      if (now === true) shut(); else timer = setTimeout(shut, 220);
    }

    // click or tap the icon: open / close
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menu.classList.contains("open")) close(true); else open();
    });
    // mouse: hovering the icon or the menu keeps it open
    var canHover = window.matchMedia("(hover: hover)").matches;
    if (canHover) {
      [btn, menu].forEach(function (el) {
        el.addEventListener("mouseenter", open);
        el.addEventListener("mouseleave", close);
      });
    }
    // click anywhere else or press Esc: close
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target) && e.target !== btn) close(true);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(true); });
    window.addEventListener("resize", function () { if (menu.classList.contains("open")) place(); });
  }

  /* Phones: a white band behind the top bar, so the page scrolling
     underneath never runs into the title or the name. */
  function band() {
    if (document.body.classList.contains("home")) return;
    var parts = [document.querySelector(".section-nav"), document.querySelector(".site-name"),
                 document.querySelector(".side-menu-btn")].filter(Boolean);
    if (!parts.length) return;
    var el = document.createElement("div");
    el.className = "top-band";
    el.style.cssText = "position:fixed;top:0;left:0;right:0;background:#fff;z-index:9;pointer-events:none;display:none;";
    document.body.appendChild(el);
    function size() {
      if (!window.matchMedia("(max-width: 760px)").matches) { el.style.display = "none"; return; }
      var bottom = 0;
      parts.forEach(function (p) { bottom = Math.max(bottom, p.getBoundingClientRect().bottom); });
      el.style.height = Math.ceil(bottom + 10) + "px";
      el.style.display = "block";
    }
    size();
    window.addEventListener("resize", size);
    if (document.fonts) document.fonts.ready.then(size);
  }

  function start() { build(); band(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
