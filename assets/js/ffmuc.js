/*!
 * Freifunk München — site behaviour
 *
 * Replaces the theme's jQuery bundle (greedy-nav, sticky footer, magnific
 * popup). Everything here is progressive: with JavaScript off the navigation
 * is a plain list, headings are plain headings and tables still scroll — only
 * the colour-scheme control disappears, because the OS setting then decides.
 *
 * No dependencies, no network requests.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ffmuc-theme";

  /* ----------------------------------------------------------------------
   * Colour scheme
   * ------------------------------------------------------------------- */

  function storedTheme() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null; // private mode, or storage disabled
    }
  }

  function storeTheme(value) {
    try {
      if (value === "auto") {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, value);
      }
    } catch (e) {
      /* preference simply will not persist; the page still switches */
    }
  }

  function applyTheme(value) {
    if (value === "light" || value === "dark") {
      document.documentElement.setAttribute("data-ff-theme", value);
    } else {
      document.documentElement.removeAttribute("data-ff-theme");
    }
  }

  function initThemeToggle() {
    var group = document.querySelector("[data-ff-theme-toggle]");
    if (!group) return;

    var buttons = group.querySelectorAll("[data-ff-theme-value]");
    var status = document.getElementById("ff-theme-status");

    function sync(value) {
      Array.prototype.forEach.call(buttons, function (btn) {
        var mine = btn.getAttribute("data-ff-theme-value") === value;
        btn.setAttribute("aria-pressed", mine ? "true" : "false");
      });
      if (status) {
        status.textContent = group.getAttribute("data-label-" + value) || "";
      }
    }

    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-ff-theme-value");
        applyTheme(value);
        storeTheme(value);
        sync(value);
      });
    });

    sync(storedTheme() || "auto");
  }

  /* ----------------------------------------------------------------------
   * Navigation
   *
   * A disclosure, not a modal: the page behind stays scrollable and nothing
   * traps focus, because the panel is part of the document flow. Escape and
   * a click outside close it, and the toggle keeps the focus so a keyboard
   * user is not dropped at the top of the page.
   * ------------------------------------------------------------------- */

  function initNav() {
    var toggle = document.querySelector("[data-ff-nav-toggle]");
    var nav = document.getElementById("ff-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      setOpen(false);
      toggle.focus();
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    // Going from the narrow layout to the wide one must not leave the panel
    // in a half-open state.
    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 62em)");
      var onChange = function (mq) {
        if (mq.matches) setOpen(false);
      };
      if (wide.addEventListener) {
        wide.addEventListener("change", onChange);
      } else if (wide.addListener) {
        wide.addListener(onChange);
      }
    }
  }

  /* ----------------------------------------------------------------------
   * Heading anchors
   *
   * Real <a> elements, so they are reachable by keyboard and announced. The
   * old implementation drew a "#" in a :hover pseudo-element, which no
   * keyboard or screen-reader user could ever reach.
   * ------------------------------------------------------------------- */

  function initHeadingAnchors() {
    var content = document.querySelector(".page__content");
    if (!content) return;

    var headings = content.querySelectorAll("h2[id], h3[id], h4[id]");
    Array.prototype.forEach.call(headings, function (heading) {
      if (heading.querySelector(".ff-anchor")) return;

      var link = document.createElement("a");
      link.className = "ff-anchor";
      link.href = "#" + heading.id;
      link.setAttribute(
        "aria-label",
        "Direktlink zum Abschnitt: " + heading.textContent.trim()
      );
      link.innerHTML = '<span aria-hidden="true">#</span>';
      heading.appendChild(link);
    });
  }

  /* ----------------------------------------------------------------------
   * Scrollable regions
   *
   * A region that scrolls must be reachable by keyboard (SC 2.1.1). Wrapping
   * wide tables keeps the <table> element itself intact — setting
   * `display: block` on a table, as the old stylesheet did, drops its rows
   * and headers from the accessibility tree.
   * ------------------------------------------------------------------- */

  function initScrollRegions() {
    var content = document.querySelector(".page__content");
    if (!content) return;

    Array.prototype.forEach.call(
      content.querySelectorAll("table"),
      function (table) {
        if (table.closest(".ff-table-scroll")) return;
        var wrap = document.createElement("div");
        wrap.className = "ff-table-scroll";
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("role", "region");
        var caption = table.querySelector("caption");
        wrap.setAttribute(
          "aria-label",
          caption ? caption.textContent.trim() : "Tabelle, horizontal scrollbar"
        );
        table.parentNode.insertBefore(wrap, table);
        wrap.appendChild(table);
      }
    );

    Array.prototype.forEach.call(content.querySelectorAll("pre"), function (pre) {
      if (pre.scrollWidth > pre.clientWidth && !pre.hasAttribute("tabindex")) {
        pre.setAttribute("tabindex", "0");
        pre.setAttribute("role", "region");
        pre.setAttribute("aria-label", "Codeblock, horizontal scrollbar");
      }
    });
  }

  /* ----------------------------------------------------------------------
   * Translated posts
   *
   * Posts carry their translations as <section data-lang="xx"> blocks. The
   * bar above the article switches between them. Two things the old inline
   * script did not do: it marks the active choice with `aria-current`, and it
   * sets a real `lang` attribute on each section, so a screen reader reads
   * the French version with a French voice instead of a German one.
   *
   * Without JavaScript nothing is hidden and all translations are readable
   * one after another.
   * ------------------------------------------------------------------- */

  var LANGS = ["de", "en", "fr", "es", "ua"];
  var LANG_ATTR = { de: "de", en: "en", fr: "fr", es: "es", ua: "uk" };

  function initLanguages() {
    var bar = document.querySelector("[data-ff-langbar]");
    var sections = document.querySelectorAll(".language-content[data-lang]");
    if (!bar || !sections.length) return;

    Array.prototype.forEach.call(sections, function (section) {
      var code = section.getAttribute("data-lang");
      section.setAttribute("lang", LANG_ATTR[code] || code);
    });

    var links = bar.querySelectorAll("[data-ff-lang]");

    function show(lang) {
      if (LANGS.indexOf(lang) === -1) lang = "de";

      Array.prototype.forEach.call(sections, function (section) {
        var mine = section.getAttribute("data-lang") === lang;
        section.classList.toggle("active", mine);
        section.hidden = !mine;
      });

      Array.prototype.forEach.call(links, function (link) {
        var mine = link.getAttribute("data-ff-lang") === lang;
        link.setAttribute("aria-current", mine ? "true" : "false");
      });

      try {
        window.localStorage.setItem("ffmuc-lang", lang);
      } catch (e) {}
    }

    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var lang = link.getAttribute("data-ff-lang");
        show(lang);
        if (history.replaceState) {
          history.replaceState(null, "", "#" + lang);
        }
      });
    });

    window.addEventListener("hashchange", function () {
      var lang = window.location.hash.slice(1);
      if (LANGS.indexOf(lang) !== -1) show(lang);
    });

    // A link someone shared wins over a stored preference, which in turn wins
    // over the browser's language list.
    var initial = window.location.hash.slice(1);
    if (LANGS.indexOf(initial) === -1) {
      try {
        initial = window.localStorage.getItem("ffmuc-lang") || "";
      } catch (e) {
        initial = "";
      }
    }
    if (LANGS.indexOf(initial) === -1) {
      // Deliberately NOT navigator.language. The page is a German URL with a
      // German title and canonical; auto-switching hid that from anyone whose
      // browser was set to another language, and from a rendering crawler.
      // A translation is shown when the reader asks for one, by #hash or by
      // the language bar, and that choice is remembered.
      initial = "de";
    }
    show(initial);
  }


  /* --- Mastodon ------------------------------------------------------- */

  // Reads the Verein's own Mastodon server through its public API. No iframe:
  // social.ffmuc.net sends X-Frame-Options: DENY. Nothing here is injected as
  // HTML. The API returns sanitised markup, but parsing it and taking only the
  // text means a compromised instance still cannot put markup on this page.

  var TOOT_MAX = 180;

  function tootText(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");

    // Their text content is not prose and must not show up as prose. The
    // parsed document is inert, so nothing here ever ran.
    doc.body.querySelectorAll("script, style, template").forEach(function (el) {
      el.parentNode.removeChild(el);
    });

    // Mastodon marks up long URLs for display: the scheme and the tail sit in
    // <span class="invisible">, the middle in <span class="ellipsis">. Taking
    // the raw text ignores that and prints the whole query string, which on a
    // link to a dashboard was longer than the post. This is what Mastodon's
    // own front end renders.
    doc.body.querySelectorAll(".invisible").forEach(function (el) {
      el.parentNode.removeChild(el);
    });
    doc.body.querySelectorAll(".ellipsis").forEach(function (el) {
      el.appendChild(doc.createTextNode("\u2026"));
    });

    // Block ends become spaces, otherwise two sentences run together as one
    // word when the markup has no whitespace between the tags.
    doc.body.querySelectorAll("p, br, li, div").forEach(function (el) {
      el.appendChild(doc.createTextNode(" "));
    });

    var text = (doc.body.textContent || "").replace(/\s+/g, " ").trim();
    if (text.length > TOOT_MAX) {
      // Cut on a word boundary so the last word is not sliced in half.
      var cut = text.slice(0, TOOT_MAX);
      var sp = cut.lastIndexOf(" ");
      if (sp > TOOT_MAX * 0.6) cut = cut.slice(0, sp);
      text = cut.replace(/[\s,.;:!?-]+$/, "") + "\u2026";
    }
    return text;
  }

  // Nothing reaches an href unless it is an absolute http(s) URL. Both the
  // toot URL from the API and data-host from the markup are outside this
  // file's control, and a "javascript:" value in either would run on click.
  var MASTODON_FALLBACK = "https://social.ffmuc.net/@freifunkMUC";

  function safeHttpUrl(value) {
    if (typeof value !== "string" || !value) return null;
    var u;
    try {
      u = new URL(value);
    } catch (e) {
      return null;
    }
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.href;
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    return ("0" + d.getDate()).slice(-2) + "." +
           ("0" + (d.getMonth() + 1)).slice(-2) + "." + d.getFullYear();
  }

  function initMastodon() {
    var root = document.querySelector("[data-ff-mastodon]");
    if (!root) return;

    var list = root.querySelector("[data-ff-toots]");
    var status = root.querySelector("[data-ff-toots-status]");
    if (!list) return;

    var host = safeHttpUrl(root.getAttribute("data-host"));
    var account = root.getAttribute("data-account");
    var limit = parseInt(root.getAttribute("data-limit"), 10) || 5;
    if (!host || !account || !/^[0-9]+$/.test(account)) return;

    var origin = new URL(host).origin;
    var profile = safeHttpUrl(origin + "/@freifunkMUC") || MASTODON_FALLBACK;

    var url = origin + "/api/v1/accounts/" + encodeURIComponent(account) +
      "/statuses?limit=" + limit + "&exclude_replies=true";

    function fail() {
      if (!status) return;
      status.textContent = "Die letzten Meldungen lassen sich gerade nicht laden.";
      status.hidden = false;
    }

    fetch(url, { credentials: "omit", referrerPolicy: "no-referrer" })
      .then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(function (items) {
        if (!Array.isArray(items)) throw new Error("bad payload");
        var shown = 0;

        items.forEach(function (item) {
          var src = item.reblog || item;
          var text = tootText(src.content || "");
          if (!text) return;

          var li = document.createElement("li");
          li.className = "ff-toot";

          var time = document.createElement("time");
          time.className = "ff-toot__date";
          time.setAttribute("datetime", String(src.created_at || "").slice(0, 10));
          time.textContent = formatDate(src.created_at);
          li.appendChild(time);

          if (item.reblog) {
            var tag = document.createElement("span");
            tag.className = "ff-toot__tag";
            tag.textContent = "geteilt";
            li.appendChild(tag);
          }

          var a = document.createElement("a");
          a.className = "ff-toot__link";
          a.href = safeHttpUrl(src.url) || profile;
          a.rel = "noopener";
          a.textContent = text;
          // WCAG 3.1.2: these posts are often English. Without this a screen
          // reader says them with German pronunciation.
          if (src.language) a.setAttribute("lang", src.language);
          li.appendChild(a);

          var media = src.media_attachments || [];
          if (media.length) {
            var m = document.createElement("span");
            m.className = "ff-toot__media";
            if (media.length > 1) {
              m.textContent = "mit " + media.length + " Anhängen";
            } else if (media[0] && media[0].type === "video") {
              m.textContent = "mit Video";
            } else if (media[0] && media[0].type === "audio") {
              m.textContent = "mit Audio";
            } else {
              m.textContent = "mit Bild";
            }
            li.appendChild(m);

            // Only the first attachment, and only its preview. A `gifv` is an
            // mp4 on Mastodon; its preview is a still, so nothing here needs
            // media-src. A post behind a content warning keeps the marker but
            // not the picture: showing it would defeat the warning.
            var first = media[0];
            var preview = first && (first.type === "image" || first.type === "gifv")
              ? safeHttpUrl(first.preview_url)
              : null;

            if (preview && !src.sensitive) {
              var fig = document.createElement("div");
              fig.className = "ff-toot__thumb";

              var img = document.createElement("img");
              img.src = preview;
              img.loading = "lazy";
              img.decoding = "async";
              img.referrerPolicy = "no-referrer";

              var small = (first.meta && first.meta.small) || {};
              if (small.width && small.height) {
                img.width = small.width;
                img.height = small.height;
              }

              // The alt text is whatever the author wrote on Mastodon. When
              // they wrote none the image is marked decorative rather than
              // given an invented description: the "mit Bild" marker above
              // already tells a screen-reader user that a picture is here.
              var desc = (first.description || "").trim();
              img.alt = desc;
              if (!desc) img.setAttribute("role", "presentation");

              fig.appendChild(img);
              li.appendChild(fig);
            }
          }

          list.appendChild(li);
          shown++;
        });

        if (!shown) { fail(); return; }
        list.hidden = false;
      })
      .catch(fail);
  }

  /* ------------------------------------------------------------------- */

  function init() {
    initThemeToggle();
    initNav();
    initHeadingAnchors();
    initScrollRegions();
    initLanguages();
    initMastodon();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
