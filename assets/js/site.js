/* ==========================================================================
   site.js - builds the header, footer and every page from the files in data/.
   You should not need to edit this file to change content.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE || {};
  var F = S.features || {};
  var page = document.body.getAttribute("data-page");
  var main = document.getElementById("main");

  /* ---------- small helpers ---------- */
  function h(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content; }
  function plain(html) { var d = document.createElement("div"); d.innerHTML = html || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function on(name) { return F[name] === true; }
  function list(a) { return Array.isArray(a) ? a : []; }


  var ICONS = {
    scholar: '<path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 10a8 8 0 0 1 7.162 3.44L24 9.5 12 0z"/>',
    orcid: '<path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 3.872-2.922 3.872-3.722 0-2.016-1.284-3.722-3.872-3.722h-2.297z"/>',
    researchgate: '<path d="M2 2h20v20H2z" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="16.2" text-anchor="middle" font-family="Georgia,serif" font-size="10" font-weight="700">RG</text>',
    github: '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    kaggle: '<path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.334"/>',
    linkedin: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    x: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.213 5.567 5.951-5.567zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
    youtube: '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
    facebook: '<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>',
    instagram: '<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>',
    mail: '<path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
    download: '<path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  };
  function icon(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">' + (ICONS[id] || "") + "</svg>"; }

  function linkIcons(withMail) {
    var out = '<ul class="links">';
    if (withMail) out += '<li><a href="mailto:' + esc(S.email) + '" title="Email" aria-label="Email">' + icon("mail") + "</a></li>";
    list(S.links).forEach(function (l) {
      if (l.show === false) return;
      out += '<li><a href="' + esc(l.url) + '" title="' + esc(l.label) + '" aria-label="' + esc(l.label) + '" rel="noopener">' + icon(l.id) + "</a></li>";
    });
    return out + "</ul>";
  }

  /* ---------- theme ---------- */
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
    var b = document.getElementById("theme-btn");
    if (b) { b.innerHTML = icon(t === "dark" ? "sun" : "moon"); b.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme"); }
  }

  /* ---------- header & footer ---------- */
  /* the ring logo: one molecule drawn four times; colours in style.css (.logo) */
  var MOL = '<path d="M-80-89H-29V-71H-80z"/><circle cx="-80" cy="-80" r="22"/><path fill-rule="evenodd" d="M-33-80a16 16 0 1 0 32 0a16 16 0 1 0-32 0zM-25.5-80a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0-17 0z"/><circle cx="11" cy="-80" r="6.5"/><circle cx="28.5" cy="-80" r="6.5"/><circle cx="46" cy="-80" r="6.5"/>';
  var LOGO = '<svg class="logo" viewBox="-104 -104 208 208" aria-hidden="true">' + ["r", "g", "b", "k"].map(function (k, i) {
    return '<g class="' + k + '" transform="rotate(' + i * 90 + ')">' + MOL + "</g>";
  }).join("") + "</svg>";
  function header() {
    var el = document.querySelector(".site-header");
    if (!el) return;
    var items = list(S.nav).filter(function (n) { return !n.feature || on(n.feature); });
    var here = (location.pathname.split("/").pop() || "index.html");
    var links = items.map(function (n) {
      var cur = n.href === here ? ' aria-current="page"' : "";
      return '<a href="' + n.href + '"' + cur + ">" + n.label + "</a>";
    }).join("");
    el.innerHTML = '<div class="wrap">' +
      '<a class="brand" href="index.html">' + LOGO + "<span>" + esc(S.name) + "<small>" + esc(S.field || "") + "</small></span></a>" +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav" aria-label="Main">' + links +
      '<button class="icon-btn" id="theme-btn" type="button"></button></nav></div>';
    var mb = el.querySelector(".menu-btn"), nav = el.querySelector(".nav");
    mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    document.getElementById("theme-btn").addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
    setTheme(document.documentElement.getAttribute("data-theme") || "light");
  }

  function footer() {
    var el = document.querySelector(".site-footer");
    if (!el) return;
    el.innerHTML = '<div class="wrap">' +
      "<address><strong>" + esc(S.honorific ? S.honorific + " " : "") + esc(S.name) + "</strong><br>" +
      list(S.address).map(esc).join("<br>") + "<br>" +
      '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" +
      (S.showPhone && S.phone ? " &middot; " + esc(S.phone) : "") + "</address>" +
      "<div>" + linkIcons(false) + '<p class="small" style="margin-top:1rem">&copy; ' + (S.copyrightYear || new Date().getFullYear()) + " " + esc(S.name) + "</p></div></div>";
  }

  function head(title, lede) {
    return '<header class="page-head"><h1>' + title + "</h1>" + (lede ? "<p>" + lede + "</p>" : "") + "</header>";
  }

  /* ---------- publications helpers ---------- */
  var PUBS = list(window.PUBLICATIONS).slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); });

  function isMe(name) { return list(S.myNames).some(function (m) { return name.trim().replace(/\.$/, "") === m.replace(/\.$/, ""); }); }
  function authorsHTML(a) {
    return String(a || "").split(";").map(function (n) {
      n = n.trim(); return isMe(n) ? '<span class="me">' + esc(n) + "</span>" : esc(n);
    }).join("; ");
  }
  function role(p) {
    var names = String(p.authors || "").split(";").map(function (s) { return s.trim(); }).filter(Boolean);
    if (names.length === 1 && isMe(names[0])) return "sole";
    if (names.length && isMe(names[0])) return "first";
    return "co";
  }
  function venue(p) {
    var v = "<em>" + p.journal + "</em> " + (p.year ? "<b>" + p.year + "</b>" : "");
    if (p.volume) v += ", <i>" + p.volume + "</i>";
    if (p.pages) v += ", " + p.pages;
    return v;
  }
  function bibtex(p) {
    var first = String(p.authors || "").split(/[;,]/)[0].replace(/[^A-Za-z]/g, "");
    var word = plain(p.title).split(/\s+/).find(function (w) { return w.length > 3; }) || "x";
    var key = first + p.year + word.replace(/[^A-Za-z]/g, "").toLowerCase();
    var f = [
      ["author", String(p.authors).split(";").map(function (s) { return s.trim(); }).join(" and ")],
      ["title", "{" + plain(p.title) + "}"],
      ["journal", plain(p.journal)], ["year", p.year], ["volume", p.volume], ["pages", plain(p.pages).replace("–", "--")], ["doi", p.doi]
    ].filter(function (x) { return x[1]; });
    return "@" + (p.type === "preprint" ? "misc" : "article") + "{" + key + ",\n" +
      f.map(function (x) { return "  " + x[0] + " = {" + x[1] + "}"; }).join(",\n") + "\n}";
  }
  /* the abstract opens under the card; "from" is a line shown above it */
  function abstractBox(text, from) {
    /* keep O-H...N on one line */
    text = text && text.replace(/[A-Z](<sub>\w<\/sub>)?&ndash;H(&middot;){3}[A-Z](<sub>\w<\/sub>)?/g, '<span class="hb">$&</span>');
    return text ? '<div class="abstract" hidden>' + (from ? '<p class="from">' + from + "</p>" : "") + "<p>" + text + "</p></div>" : "";
  }
  function abstractBtn(text, label) { return text ? '<button class="tag" type="button" data-abs aria-expanded="false">' + (label || "Abstract") + "</button>" : ""; }
  function blogBtn(id) { return id ? '<a class="tag" href="blog.html#' + esc(id) + '">Blog</a>' : ""; }
  /* slides: a link when the file is there, otherwise a button that says so */
  function pptBtn(file) { return file ? '<a class="tag" href="' + esc(file) + '">PPT</a>' : '<button class="tag" type="button" data-soon>PPT</button>'; }

  function pubItem(p, opts) {
    opts = opts || {};
    var flags = "";
    if (p.type === "preprint") flags += '<span class="tag flag">Preprint</span>';
    if (p.type === "forthcoming") flags += '<span class="tag flag">Forthcoming</span>';
    var r = role(p);
    if (!opts.compact && r === "sole") flags += '<span class="tag flag">Sole author</span>';
    var acts = "";
    if (!opts.compact) acts += abstractBtn(p.abstract);
    if (p.doi) acts += '<a class="tag" href="https://doi.org/' + esc(p.doi) + '" rel="noopener">DOI</a>';
    if (p.pdf) acts += '<a class="tag" href="' + esc(p.pdf) + '">PDF</a>';
    if (!opts.compact) {
      if (!p.pdf && p.type === "article")
        acts += '<a class="tag" href="mailto:' + esc(S.email) + "?subject=" + encodeURIComponent("PDF request: " + plain(p.title)) + '">Request PDF</a>';
      acts += blogBtn(p.blog) + pptBtn(p.ppt) + '<button class="tag" type="button" data-bib>Cite</button>';
    }
    var fig = !opts.compact && p.toc;
    return '<li class="pub' + (fig ? ' card pub-card"><figure>' + duo("pubs/" + p.toc, "Graphic for: " + p.title) + "</figure><div>" : '">') +
      '<div class="title">' + p.title + "</div>" +
      '<div class="authors">' + authorsHTML(p.authors) + "</div>" +
      '<div class="venue">' + venue(p) + "</div>" +
      (p.note && !opts.compact ? '<div class="note">' + p.note + "</div>" : "") +
      '<div class="actions">' + flags + acts + "</div>" +
      (opts.compact ? "" : '<pre class="bib">' + esc(bibtex(p)) + "</pre>") + (fig ? "</div>" : "") + (opts.compact ? "" : abstractBox(p.abstract)) + "</li>";
  }
  function wireBib(root) {
    root.addEventListener("click", function (e) {
      var a = e.target.closest("[data-abs]"), soon = e.target.closest("[data-soon]");
      if (a) {
        var box = a.closest(".pub-card").querySelector(".abstract");
        box.hidden = !box.hidden;
        a.setAttribute("aria-expanded", !box.hidden);
      }
      if (soon) {
        soon.textContent = "Coming soon";
        setTimeout(function () { soon.textContent = "PPT"; }, 2000);
      }
      var b = e.target.closest("[data-bib]");
      if (!b) return;
      var pre = b.closest(".pub").querySelector(".bib");
      var open = pre.classList.toggle("open");
      b.textContent = open ? "Hide" : "Cite";
      if (open && navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(function () { b.textContent = "Copied ✓"; }, function () {});
    });
  }

  /* ---------- pages ---------- */
  var PAGES = {};

  PAGES.home = function () {
    var P = window.PROFILE || {};
    var news = list(window.NEWS);
    var html =
      '<section class="card intro"><div class="hello">' +
      "<h1>" + esc(S.honorific ? S.honorific + " " : "") + esc(S.name) + "</h1>" +
      '<p class="role">' + esc(S.position) + " &middot; " + esc(S.degree ? S.degree + " " : "") + esc(S.field) + "<br>" + esc(S.affiliation) + "</p>" +
      '<div class="about">' + list(P.about).map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>" +
      '<div class="reach">' + linkIcons(true) +
      '<a class="btn" href="' + esc(S.cv) + '">' + icon("download") + "CV (PDF)</a></div>" +
      "</div>" +
      '<figure class="portrait"><img src="assets/img/portrait.jpg" alt="Portrait of ' + esc(S.name) + '" width="800" height="1000">' +
      "</figure></section>";

    if (on("openings") && window.OPENINGS)
      html += '<div class="notice"><p>' + window.OPENINGS.banner + ' <a href="join.html">Details &rarr;</a></p></div>';

    var recent = PUBS.filter(function (p) { return p.type !== "forthcoming"; }).slice(0, S.recentPapers || 8);
    function box(label, inner) { return '<div class="scroll-box" tabindex="0" role="region" aria-label="' + label + '">' + inner + "</div>"; }
    html += '<div class="two-col">' +
      '<section class="card"><h2>News</h2>' +
      box("News", '<ul class="line">' + news.map(function (n) {
        return '<li><span class="when">' + n.date + "</span><span>" + n.text + "</span></li>";
      }).join("") + "</ul>") + "</section>" +
      '<section class="card"><h2>Recent papers<a class="more" href="publications.html">All papers</a></h2>' +
      box("Recent papers", '<ol class="pubs">' + recent.map(function (p) { return pubItem(p, { compact: true }); }).join("") + "</ol>") +
      "</section></div>";

    main.innerHTML = html;

    /* biography: choose the text size nearest to 16 px that fills the last line,
       so the block ends straight at the right edge in every browser and window */
    var bio = main.querySelector(".about p:last-child"), wide = 0;
    function fill() {
      var r = document.createRange(); r.selectNodeContents(bio);
      var q = r.getClientRects(), b = bio.getBoundingClientRect();
      return (q[q.length - 1].right - b.left) / b.width;
    }
    function fit() {
      if (!bio || bio.clientWidth === wide) return;
      wide = bio.clientWidth;
      bio.style.textAlignLast = "auto";
      /* first choice a nearly full line; in narrow windows a little less will do */
      var best = 0, size = "";
      for (var k = 0; k <= 60; k++) {
        for (var sign = -1; sign <= 1; sign += 2) {
          var px = 18.5 + sign * k * 0.025 + "px";
          bio.style.fontSize = px;
          var f = fill();
          if (f > best + 0.02) { best = f; size = px; }
          if (f > 0.94) { k = 99; break; }
        }
      }
      bio.style.fontSize = size;
      if (best > 0.8) bio.style.textAlignLast = "justify";
    }
    fit();
    window.addEventListener("resize", fit);
    if (document.fonts) document.fonts.ready.then(function () { wide = 0; fit(); });
  };

  PAGES.publications = function () {
    var counted = PUBS.filter(function (p) { return p.type !== "forthcoming" && !p.published; });
    var articles = counted.filter(function (p) { return p.type === "article"; }).length;
    /* every preprint counts here; first and sole author count each paper once */
    var pre = PUBS.filter(function (p) { return p.type === "preprint"; }).length;
    var first = counted.filter(function (p) { return role(p) === "first" || role(p) === "sole"; }).length;
    var sole = counted.filter(function (p) { return role(p) === "sole"; }).length;
    var stats = '<div class="stats">' +
      "<div><b>" + articles + "</b><span>Journal articles</span></div>" +
      (pre ? "<div><b>" + pre + "</b><span>Preprints</span></div>" : "") +
      "<div><b>" + first + "</b><span>First author</span></div>" +
      "<div><b>" + sole + "</b><span>Sole author</span></div>";
    var C = S.citationStats || {};
    if (on("citationStats")) {
      if (C.citations != null) stats += "<div><b>" + C.citations + "</b><span>Citations</span></div>";
      if (C.hIndex != null) stats += "<div><b>" + C.hIndex + "</b><span>h-index</span></div>";
      if (C.i10 != null) stats += "<div><b>" + C.i10 + "</b><span>i10-index</span></div>";
      stats += '<span class="note">Google Scholar' + (C.updated ? ", " + esc(C.updated) : "") + "</span>";
    }
    stats += "</div>";

    var years = []; PUBS.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
    var types = [["all", "All"], ["article", "Journal articles"], ["preprint", "Preprints"]];
    if (PUBS.some(function (p) { return p.type === "forthcoming"; })) types.push(["forthcoming", "Forthcoming"]);
    var T = window.THESIS;

    main.innerHTML = head("Publications", "") +
      '<div class="pub-bar">' + stats +
      '<div class="controls"><input type="search" id="q" placeholder="Search title, author, journal, year" aria-label="Search publications">' +
      '<select id="yr" aria-label="Year"><option value="">All years</option>' + years.map(function (y) { return "<option>" + y + "</option>"; }).join("") + "</select>" +
      '<div class="chips" role="group" aria-label="Type">' + types.map(function (t, i) { return '<button class="chip" type="button" data-type="' + t[0] + '" aria-pressed="' + (i === 0) + '">' + t[1] + "</button>"; }).join("") + "</div></div></div>" +
      '<div id="pub-out"></div>' +
      (T ? '<div class="year-group wide"><h3>Thesis</h3><div class="pub card pub-card"><figure>' + duo("pubs/" + T.toc, "Graphic for the thesis") + '</figure><div><div class="title">' + T.title + '</div>' +
        '<div class="venue">PhD thesis, ' + T.institution + ", <b>" + T.year + '</b></div>' +
        '<div class="actions">' + abstractBtn(T.summary, "Summary") + (T.url ? '<a class="tag" href="' + esc(T.url) + '" rel="noopener">Read the thesis</a>' : "") + blogBtn(T.blog) + pptBtn(T.ppt) + "</div></div>" + abstractBox(T.summary) + "</div></div>" : "");

    var state = { q: "", yr: "", type: "all" };
    var out = document.getElementById("pub-out");
    function draw() {
      var q = state.q.toLowerCase();
      var rows = PUBS.filter(function (p) {
        if (state.type !== "all" && p.type !== state.type) return false;
        if (state.yr && String(p.year) !== state.yr) return false;
        if (q && (plain(p.title) + " " + plain(p.abstract || "") + " " + p.authors + " " + plain(p.journal) + " " + p.year).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      if (!rows.length) { out.innerHTML = '<p class="empty">No matching publications.</p>'; return; }
      var html = "", cur = null;
      rows.forEach(function (p) {
        if (p.year !== cur) { if (cur !== null) html += "</ol></div>"; cur = p.year; html += '<div class="year-group wide"><h3>' + p.year + '</h3><ol class="pubs">'; }
        html += pubItem(p);
      });
      out.innerHTML = html + "</ol></div>";
    }
    document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value; draw(); });
    document.getElementById("yr").addEventListener("change", function (e) { state.yr = e.target.value; draw(); });
    main.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        main.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        state.type = b.getAttribute("data-type"); draw();
      });
    });
    wireBib(main);
    draw();
  };

  /* a picture with a light and a dark version */
  function duo(path, alt) {
    return ["", "-dark"].map(function (v) {
      return '<img class="' + (v ? "on-dark" : "on-light") + '" src="assets/img/' + path + v + '.svg" alt="' + esc(plain(alt)) + '">';
    }).join("");
  }
  function deflist(rows) {
    return rows ? "<dl>" + rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>"; }).join("") + "</dl>" : "";
  }

  PAGES.research = function () {
    var R = list((window.PROFILE || {}).research);
    main.innerHTML = head("Research", "") +
      '<nav class="areas" aria-label="Research areas">' + R.map(function (r, i) {
        return '<a href="#area-' + (i + 1) + '">' + r.short + "</a>";
      }).join("") + "</nav>" +
      R.map(function (r, i) {
        return '<section class="section" id="area-' + (i + 1) + '"><h2>' + r.title + '<span class="more muted">' + r.period + "</span></h2>" +
          '<article class="card area"><figure>' + duo("research/" + r.figure, r.caption) + "</figure>" +
          "<div><p>" + r.text + "</p></div></article></section>";
      }).join("");
    /* Beside the figure the text is 10 or 11 full lines. Fonts differ between computers,
       so the type size is adjusted a little until the last line is full as well. */
    function fit() {
      main.querySelectorAll(".area p").forEach(function (p) {
        p.style.fontSize = p.style.textAlignLast = "";
        if (matchMedia("(max-width: 800px)").matches) return;
        function find(least) { return [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8, -8].some(function (k) {
          p.style.fontSize = (3.9 + k * 0.03) + "cqw";
          var box = p.getBoundingClientRect(), line = parseFloat(getComputedStyle(p).lineHeight), r = document.createRange();
          var n = Math.round(box.height / line);
          if (n !== 11 && n !== 10) return false;
          r.selectNodeContents(p);
          var end = Math.max.apply(null, Array.prototype.map.call(r.getClientRects(), function (c) { return c.bottom > box.bottom - line / 2 ? c.right : 0; }));
          return (end - box.left) / box.width > least;
        }); }
        var ok = find(0.9) || find(0.75);
        if (ok) p.style.textAlignLast = "justify"; else p.style.fontSize = "";
      });
    }
    fit();
    window.addEventListener("resize", fit);
    if (document.fonts) document.fonts.ready.then(fit);
    /* the page is drawn after loading, so a link such as research.html#area-3 is followed here */
    var t = /^#area-\d+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView();
  };

  function tool(s) {
    var body = "<h3>" + (s.logo ? duo("software/" + s.logo, s.name) : s.name) + "</h3><p>" + s.text + "</p>" +
      deflist(s.io) +
      (s.numbers ? '<div class="numbers">' + s.numbers.map(function (r) { return "<div><b>" + r[0] + "</b><span>" + r[1] + "</span></div>"; }).join("") + "</div>" : "") +
      '<div class="actions">' + list(s.links).map(function (l) { return '<a class="btn" href="' + esc(l.url) + '" rel="noopener">' + l.label + "</a>"; }).join("") + "</div>";
    if (!s.figure) return '<article class="card tool">' + body + "</article>";
    return '<article class="card tool-wide"><div class="tool">' + body + "</div><figure>" + duo("software/" + s.figure, s.caption) +
      "<figcaption>" + s.caption + "</figcaption></figure></article>";
  }

  PAGES.software = function () {
    main.innerHTML = head("Software", "") + list(window.SOFTWARE).map(function (g) {
      var wide = g.items.some(function (s) { return s.figure; });
      return '<section class="section"><h2>' + g.title + "</h2>" + (wide ? g.items.map(tool).join("") : '<div class="grid">' + g.items.map(tool).join("") + "</div>") + "</section>";
    }).join("");
    /* program descriptions: four full lines in every card. The type size is
       changed by a fraction until the last line reaches the right edge. Where
       four do not fit (narrow windows), all cards get three or five full lines. */
    function size(p, lines) {
      p.style.fontSize = p.style.lineHeight = p.style.textAlignLast = "";
      var css = getComputedStyle(p), base = parseFloat(css.fontSize), line = parseFloat(css.lineHeight), best = 0, px = "";
      p.style.lineHeight = line + "px";
      for (var k = 0; k <= 72 && best < 0.92; k++) {
        for (var sign = -1; sign <= 1; sign += 2) {
          if (sign < 0 && k > 36) continue;
          p.style.fontSize = base + sign * k * 0.05 + "px";
          var box = p.getBoundingClientRect(), r = document.createRange();
          if (Math.round(box.height / line) !== lines) continue;
          r.selectNodeContents(p);
          var q = r.getClientRects(), f = (q[q.length - 1].right - box.left) / box.width;
          if (f > best + 0.02) { best = f; px = p.style.fontSize; }
        }
      }
      p.style.fontSize = "";
      return best > 0.75 ? px : "";
    }
    function fit() {
      var P = Array.prototype.slice.call(main.querySelectorAll(".card.tool > p"));
      [4, 3, 5].some(function (n) {
        var px = P.map(function (p) { return size(p, n); });
        if (!px.every(Boolean)) return false;
        P.forEach(function (p, i) { p.style.fontSize = px[i]; p.style.textAlignLast = "justify"; });
        return true;
      });
    }
    fit();
    window.addEventListener("resize", fit);
    if (document.fonts) document.fonts.ready.then(fit);
  };

  PAGES.talks = function () {
    var T = list(window.TALKS), M = list(window.MEETINGS);
    main.innerHTML = head("Talks", "") +
      '<section class="section" style="margin-top:0"><h2>Presentations</h2>' + T.map(function (t) {
        var paper = PUBS.filter(function (p) { return t.doi && String(p.doi).toLowerCase() === t.doi.toLowerCase(); })[0] || {};
        return '<article class="card pub-card talk">' + (t.toc ? "<figure>" + duo(t.toc, "Graphic for the talk: " + t.title) + "</figure>" : "") +
          '<div><div class="talk-date">' + t.date + (t.kind ? " &middot; " + t.kind : "") + '</div><div class="title">' + t.title + "</div>" +
          '<div class="venue">' + t.event + "<br>" + t.place + "</div>" +
          '<div class="actions">' + abstractBtn(paper.abstract) + (t.doi ? '<a class="tag" href="https://doi.org/' + esc(t.doi) + '" rel="noopener">Related paper</a>' : "") + pptBtn(t.ppt) + "</div></div>" +
          abstractBox(paper.abstract, "Abstract of the related paper") + "</article>";
      }).join("") + "</section>" +
      '<section class="section"><h2>Meetings attended</h2><ul class="meetings" style="--half:' + Math.ceil(M.length / 2) + '">' + M.map(function (m) {
        return '<li><span class="when">' + m.date + "</span><div>" + m.name + '<div class="small muted">' + m.place + "</div></div></li>";
      }).join("") + "</ul></section>";
    wireBib(main);
  };

  function personCard(p) {
    var initials = plain(p.name).replace(/^(Prof|Dr)\.?\s+/i, "").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2);
    return '<article class="card person">' +
      (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<div class="ph">' + initials + "</div>") +
      '<div class="who"><h3>' + p.name + "</h3>" +
      '<div class="role">' + [p.role, p.title].filter(Boolean).join(" &middot; ") + "</div>" +
      '<div class="org">' + p.org + "</div>" +
      (p.email ? '<div class="mail">' + esc(p.email) + "</div>" : "") +
      '<div class="plinks">' + list(p.links).map(function (l) { return '<a class="tag" href="' + esc(l.url) + '" rel="noopener">' + l.label + "</a>"; }).join("") + "</div></div></article>";
  }
  PAGES.people = function () {
    var P = window.PEOPLE || {};
    var html = head(on("group") ? "Group" : "People", "");
    if (on("group")) {
      html += '<section class="section" style="margin-top:0"><h2>Members</h2>' +
        (list(P.group).length ? '<div class="people-grid">' + P.group.map(personCard).join("") + "</div>" : '<p class="muted">No members listed yet.</p>') + "</section>";
      if (list(P.alumni).length) html += '<section class="section"><h2>Alumni</h2><div class="people-grid">' + P.alumni.map(personCard).join("") + "</div></section>";
    }
    html += '<section class="section"' + (on("group") ? "" : ' style="margin-top:0"') + '><h2>Supervisors</h2><div class="people-grid">' + list(P.mentors).map(personCard).join("") + "</div></section>" +
      '<section class="section"><h2>Collaborators</h2><div class="people-grid">' + list(P.collaborators).map(personCard).join("") + "</div></section>";
    main.innerHTML = html;
  };

  PAGES.gallery = function () {
    var albums = list(window.GALLERY).filter(function (a) { return list(a.photos).length; });
    /* one card per album: a large photo and three small ones; a click opens the album there */
    main.innerHTML = head("Gallery", "") + '<div class="albums">' + albums.map(function (a, n) {
      var more = a.photos.length - 4;
      return '<article class="card album"><div class="shots">' + a.photos.slice(0, 4).map(function (p, i) {
        return '<a href="' + esc(p.src) + '" data-album="' + n + '" data-photo="' + i + '"><img src="' + esc(p.src) + '" alt="' + esc(plain(p.caption || a.title)) + '" loading="lazy">' +
          (i === 3 && more > 0 ? '<span class="more-shots">+' + more + "</span>" : "") + "</a>";
      }).join("") + '</div><h2><a href="' + esc(a.photos[0].src) + '" data-album="' + n + '" data-photo="0">' + a.title + "</a></h2>" +
        '<div class="when">' + [a.date, a.photos.length + (a.photos.length === 1 ? " photo" : " photos")].filter(Boolean).join(" &middot; ") + "</div></article>";
    }).join("") + "</div>" +
      '<dialog class="zoom" id="zoom" aria-label="Photo viewer">' +
      '<div class="ztop"><b></b><span class="zcount"></span></div>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<div class="strip"></div>' +
      '<button type="button" class="zbtn zclose" aria-label="Close">&times;</button>' +
      '<button type="button" class="zbtn zprev" aria-label="Previous photo">&#8249;</button>' +
      '<button type="button" class="zbtn znext" aria-label="Next photo">&#8250;</button></dialog>';

    /* Photo viewer for one album: arrows, arrow keys, swipe, or the small photos below. */
    var dlg = document.getElementById("zoom"), strip = dlg.querySelector(".strip"), album = albums[0], cur = 0;
    function show(i) {
      var n = album.photos.length; cur = (i + n) % n;
      var p = album.photos[cur], img = dlg.querySelector("figure img");
      img.src = p.src; img.alt = plain(p.caption || album.title);
      dlg.querySelector("figcaption").innerHTML = p.caption || album.text || "";
      dlg.querySelector(".zcount").textContent = (cur + 1) + " / " + n;
      strip.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-current", k === cur); });
      var b = strip.children[cur]; strip.scrollLeft = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
    }
    main.querySelector(".albums").addEventListener("click", function (e) {
      var a = e.target.closest("[data-album]");
      if (!a || !dlg.showModal) return;
      e.preventDefault();
      album = albums[+a.getAttribute("data-album")];
      dlg.querySelector(".ztop b").innerHTML = album.title;
      strip.innerHTML = album.photos.map(function (p, i) { return '<button type="button" aria-label="Photo ' + (i + 1) + '"><img src="' + esc(p.src) + '" alt=""></button>'; }).join("");
      dlg.showModal();
      show(+a.getAttribute("data-photo"));
    });
    strip.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) show(Array.prototype.indexOf.call(strip.children, b));
    });
    dlg.querySelector(".zprev").addEventListener("click", function () { show(cur - 1); });
    dlg.querySelector(".znext").addEventListener("click", function () { show(cur + 1); });
    dlg.querySelector(".zclose").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.tagName === "FIGURE") dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
    var x0 = null, fig = dlg.querySelector("figure");
    fig.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    fig.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
  };

  PAGES.cv = function () {
    /* cards two by two in the order of data/cv.js; wide: true takes the full width,
       timeline: true puts the dates on a line */
    main.innerHTML = head("Curriculum vitae", '<a class="btn" href="' + esc(S.cv) + '">' + icon("download") + "Download full CV (PDF)</a>") +
      '<div class="cv-grid">' + list(window.CV).map(function (sec) {
        return '<section class="card' + (sec.wide ? " wide" : "") + '"><h2>' + sec.heading + '</h2><ul class="' + (sec.timeline ? "line" : "facts") + '">' +
          list(sec.rows).map(function (r) {
            return '<li><span class="when">' + r.when + "</span><div>" +
              (r.what ? '<div class="what">' + r.what + "</div>" : "") +
              (r.where ? '<div class="where">' + r.where + "</div>" : "") +
              (r.detail ? '<div class="detail">' + r.detail + "</div>" : "") + "</div></li>";
          }).join("") + "</ul></section>";
      }).join("") +
      '<section class="card"><h2>Publications and talks</h2><p>See <a href="publications.html">Publications</a> and <a href="talks.html">Talks</a>.</p></section></div>';
  };

  PAGES.links = function () {
    var secs = list(window.LINKS), pick = "";
    main.innerHTML = head("Links", "") +
      '<div class="controls"><input type="search" id="lq" placeholder="Search the links, for example docking or basis set" aria-label="Search the links">' +
      '<div class="chips" role="group" aria-label="Topic">' + ["All"].concat(secs.map(function (s) { return s.title; })).map(function (t, i) {
        return '<button class="chip" type="button" data-sec="' + (i ? esc(t) : "") + '" aria-pressed="' + !i + '">' + t + "</button>";
      }).join("") + "</div></div>" +
      '<div id="link-out">' + secs.map(function (s) {
        return '<section class="section link-sec" data-sec="' + esc(s.title) + '"><h2>' + s.title + "</h2>" + list(s.groups).map(function (g) {
          return '<div class="card link-group"><h3>' + g.name + '</h3><ul class="linklist">' + list(g.items).map(function (it) {
            return '<li><a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + it.name + "</a>" + (it.note ? '<span class="note">' + it.note + "</span>" : "") + "</li>";
          }).join("") + "</ul></div>";
        }).join("") + "</section>";
      }).join("") +
      '</div><p class="empty" id="link-empty" hidden>No links match.</p>';

    var q = document.getElementById("lq");
    /* a word finds a link by its name, its note or the heading above it */
    function filter() {
      var v = q.value.trim().toLowerCase(), any = false;
      function has(el) { return el.textContent.toLowerCase().indexOf(v) >= 0; }
      main.querySelectorAll(".link-sec").forEach(function (sec) {
        var open = !pick || sec.getAttribute("data-sec") === pick, secHit = false;
        sec.querySelectorAll(".link-group").forEach(function (g) {
          var all = !v || has(g.querySelector("h3")) || has(sec.querySelector("h2")), gHit = all;
          g.querySelectorAll("li").forEach(function (li) {
            var hit = all || has(li);
            li.hidden = !hit; if (hit) gHit = true;
          });
          g.hidden = !gHit; if (gHit) secHit = true;
        });
        sec.hidden = !(open && secHit); if (open && secHit) any = true;
      });
      document.getElementById("link-empty").hidden = any;
    }
    q.addEventListener("input", filter);
    main.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        pick = b.getAttribute("data-sec");
        main.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
        filter();
      });
    });
  };

  /* Toolbox: the calculators and their formulas are in data/calc.js */
  PAGES.calc = function () {
    var secs = list(window.CALCS), cards = [];
    function num(x, digits) {
      if (typeof x === "string") return x;
      if (typeof x !== "number" || !isFinite(x)) return "&ndash;";
      if (x === 0) return "0";
      var a = Math.abs(x);
      if (a >= 1e-3 && a < 1e9) return String(Number(x.toPrecision(Math.max(digits || 5, a >= 1e5 ? 9 : 0)))).replace("-", "&minus;");
      var p = x.toExponential((digits || 5) - 1).split("e");
      return String(Number(p[0])).replace("-", "&minus;") + " &times; 10<sup>" + String(Number(p[1])).replace("-", "&minus;") + "</sup>";
    }
    function field(f, id) {
      var box = "";
      if (f[3] !== "only") box = '<input id="' + id + '" ' + (f[2] === "text" ? 'type="text" spellcheck="false" autocomplete="off"' : 'type="number" step="any"') + ' value="' + esc(String(f[1])) + '">';
      if (Array.isArray(f[2])) box += '<select ' + (box ? 'aria-label="Unit"' : 'id="' + id + '"') + ">" + f[2].map(function (u, i) { return '<option value="' + i + '">' + u[0] + "</option>"; }).join("") + "</select>";
      return '<div class="cf"><label for="' + id + '">' + f[0] + '</label><div class="cbox">' + box + "</div></div>";
    }
    main.innerHTML = head("Toolbox", "") +
      '<div class="controls"><div class="chips" role="group" aria-label="Section">' + ["All"].concat(secs.map(function (s) { return s.title; })).map(function (t, i) {
        return '<button class="chip" type="button" data-sec="' + (i ? esc(t) : "") + '" aria-pressed="' + !i + '">' + t + "</button>";
      }).join("") + "</div></div>" +
      secs.map(function (s) {
        return '<section class="section calc-sec" data-sec="' + esc(s.title) + '"><h2>' + s.title + '</h2><div class="calcs">' + s.items.map(function (c) {
          var n = cards.push(c) - 1, id = "c" + n + "-";
          return '<article class="card calc" data-calc="' + n + '"><h3>' + c.name + '</h3><div class="cfs">' +
            (c.units ? c.units.map(function (u, i) { return field([u[0], ""], id + i); }) : c.in.map(function (f, i) { return field(f, id + i); })).join("") + "</div>" +
            (c.out ? '<dl aria-live="polite">' + c.out.map(function (o) { return "<div><dt>" + o + "</dt><dd></dd></div>"; }).join("") + "</dl>" : "") +
            (c.formula ? '<p class="how">' + c.formula + "</p>" : "") + "</article>";
        }).join("") + "</div></section>";
      }).join("");

    main.querySelectorAll(".calc").forEach(function (el) {
      var c = cards[+el.getAttribute("data-calc")], fs = [].slice.call(el.querySelectorAll(".cf"));
      if (c.units) {
        var boxes = fs.map(function (f) { return f.querySelector("input"); });
        var convert = function (from) {
          var u = c.units[from][1], x = parseFloat(boxes[from].value), ref = typeof u === "number" ? x / u : u[1](x);
          boxes.forEach(function (b, i) {
            if (i === from) return;
            var w = c.units[i][1], y = typeof w === "number" ? ref * w : w[0](ref);
            b.value = isFinite(y) ? Number(y.toPrecision(7)) : "";
          });
        };
        boxes.forEach(function (b, i) { b.addEventListener("input", function () { convert(i); }); });
        boxes[c.start[0]].value = c.start[1]; convert(c.start[0]);
        return;
      }
      var run = function () {
        var res = c.run(c.in.map(function (f, i) {
          var inp = fs[i].querySelector("input"), sel = fs[i].querySelector("select"), k = sel ? f[2][+sel.value][1] : 1;
          return f[2] === "text" ? inp.value : inp ? parseFloat(inp.value) * k : k;
        }));
        el.querySelectorAll("dd").forEach(function (d, i) { d.innerHTML = res ? num(res[i], c.digits) : "&ndash;"; });
      };
      el.addEventListener("input", run); run();
    });

    main.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        var pick = b.getAttribute("data-sec");
        main.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        main.querySelectorAll(".calc-sec").forEach(function (s) { s.hidden = !!pick && s.getAttribute("data-sec") !== pick; });
      });
    });
  };

  PAGES.teaching = function () {
    var T = window.TEACHING || {};
    main.innerHTML = head("Teaching", T.intro || "") +
      '<ul class="rows">' + list(T.courses).map(function (c) {
        return '<li><span class="when">' + c.when + '</span><div><div class="what">' + (c.code ? c.code + " &middot; " : "") + (c.url ? '<a href="' + esc(c.url) + '">' + c.title + "</a>" : c.title) + "</div>" +
          '<div class="where">' + [c.level, c.place].filter(Boolean).join(" &middot; ") + "</div></div></li>";
      }).join("") + "</ul>";
  };

  PAGES.join = function () {
    var O = window.OPENINGS || {};
    main.innerHTML = head("Join us", "") +
      '<div style="max-width:var(--text)">' + list(O.text).map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      (list(O.positions).length ? '<section class="section"><h2>Open positions</h2><ul class="rows">' + O.positions.map(function (p) {
        return '<li><span class="when">' + (p.deadline || "Open") + '</span><div><div class="what">' + p.title + '</div><div class="detail">' + p.text + "</div></div></li>";
      }).join("") + "</ul></section>" : "") +
      '<p><a class="btn" href="mailto:' + esc(S.email) + '?subject=' + encodeURIComponent("Application") + '">' + icon("mail") + "Email " + esc(S.email) + "</a></p></div>";
  };

  PAGES.blog = function () {
    var posts = list(window.POSTS);
    function slug(s) { return plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
    /* a body line that already starts with <p ...>, <table> or <figure> is used as-is */
    function paras(a) { return list(a).map(function (b) { return /^<(p[ >]|table|figure)/.test(b) ? b : "<p>" + b + "</p>"; }).join(""); }

    function minutes(p) {
      var text = [p.summary].concat(list(p.body), list(p.sections).reduce(function (a, x) { return a.concat(x.body); }, [])).join(" ");
      return Math.max(1, Math.round(plain(text).split(/\s+/).length / 200)) + " min read";
    }
    /* the cover of a post is its first graphic */
    function cover(p) {
      var all = list(p.body).concat(list(p.sections).reduce(function (a, x) { return a.concat(x.body); }, [])).join("");
      var f = /<figure class="family-fig">([\s\S]*?)<figcaption>/.exec(all);
      return f ? '<div class="cover">' + f[1].replace(/alt="[^"]*"/g, 'alt=""') + "</div>" : "";
    }
    posts.forEach(function (p) { p.id = slug(p.title); p.meta = p.date + " &middot; " + minutes(p); });

    function front() {
      main.innerHTML = head("Blog", "") + '<div class="posts">' + posts.map(function (p) {
        return '<article class="card post-card">' + cover(p) + '<div class="post-text"><div class="meta">' + p.meta + "</div>" +
          '<h2><a href="#' + p.id + '">' + p.title + "</a></h2><p>" + p.summary + "</p></div></article>";
      }).join("") + "</div>";
    }

    function step(p, label, side) {
      return p ? '<a class="card ' + side + '" href="#' + p.id + '"><span>' + label + "</span><b>" + p.title + "</b></a>" : '<a class="card ' + side + '" href="blog.html"><span>Blog</span><b>All posts</b></a>';
    }

    var io = null;
    function read(p, n) {
      var refs = typeof p.refs === "string" ? [p.refs] : list(p.refs);
      var heads = list(p.sections).map(function (x) { return [p.id + "--" + slug(x.heading), x.heading]; });
      if (refs.length) heads.push([p.id + "--references", "References"]);
      main.innerHTML = '<article class="post" id="' + p.id + '"><header class="post-head">' +
        '<a class="back" href="blog.html">&larr; All posts</a><h1>' + p.title + '</h1><p class="lede">' + p.summary + '</p><div class="meta">' + p.meta + "</div></header>" +
        '<div class="blog-layout"><div class="blog-main">' +
        (p.image ? '<figure class="post-fig"><img src="' + esc(p.image) + '" alt="">' + (p.imageCaption ? "<figcaption>" + p.imageCaption + "</figcaption>" : "") + "</figure>" : "") +
        paras(p.body) +
        list(p.sections).map(function (x, i) { return '<h2 id="' + heads[i][0] + '">' + x.heading + "</h2>" + paras(x.body); }).join("") +
        (refs.length ? '<h2 id="' + p.id + '--references">References</h2><ol class="refs">' + refs.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ol>" : "") +
        "</div>" +
        '<aside class="toc"><details open><summary>In this post</summary><ol>' + heads.map(function (h) { return '<li><a href="#' + h[0] + '">' + h[1] + "</a></li>"; }).join("") + "</ol></details></aside></div>" +
        '<nav class="post-nav" aria-label="More posts">' + step(posts[n - 1], "Previous", "prev") + step(posts[n + 1], "Next", "next") + "</nav></article>";
      /* on phones the contents sit above the text, so start folded */
      if (window.matchMedia && matchMedia("(max-width: 900px)").matches) main.querySelector(".toc details").open = false;

      /* mark the section on screen in the contents */
      if (io) io.disconnect();
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) main.querySelectorAll(".toc a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
          });
        }, { rootMargin: "-10% 0px -70% 0px" });
        main.querySelectorAll(".blog-main h2[id]").forEach(function (h) { io.observe(h); });
      }
    }

    /* blog.html shows all posts; blog.html#post or #post--section opens one */
    var shown = null, site = document.title;
    function route() {
      var hash = decodeURIComponent(location.hash.slice(1)), id = hash.split("--")[0], n = -1;
      if (hash === "main") return;
      posts.forEach(function (p, i) { if (p.id === id) n = i; });
      if (shown !== n) {
        if (n < 0) front(); else read(posts[n], n);
        document.title = n < 0 ? site : plain(posts[n].title) + " \u00b7 " + S.name;
        shown = n;
      }
      var target = n >= 0 && hash !== id && document.getElementById(hash);
      if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", route);
    shown = -2; route();
    /* the graphics have their height only now: go to the section again */
    window.addEventListener("load", function () { if (location.hash.indexOf("--") > 0) route(); });
  };

  /* Pages switched off in config.js send visitors back to the home page. */
  var GATED = { teaching: "teaching", blog: "blog", join: "openings", gallery: "gallery" };

  header();
  footer();
  if (GATED[page] && !on(GATED[page])) { location.replace("index.html"); return; }
  if (PAGES[page]) PAGES[page]();
})();
