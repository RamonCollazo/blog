(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var dark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      var next = dark ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  document.querySelectorAll(".code").forEach(function (block) {
    var btn = block.querySelector(".code-copy");
    var code = block.querySelector("pre code");
    if (!btn || !code || !navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy"; }, 1600);
      }, function () {
        btn.textContent = "Copy failed";
        setTimeout(function () { btn.textContent = "Copy"; }, 1600);
      });
    });
  });

  var navs = Array.prototype.slice.call(document.querySelectorAll(".toc"));
  if (!navs.length) return;
  var pop = document.querySelector(".toc-pop");
  var ids = Array.prototype.map.call(navs[0].querySelectorAll("a"), function (a) {
    return decodeURIComponent(a.getAttribute("href").slice(1));
  });
  var heads = ids.map(function (id) { return document.getElementById(id); });
  var current = -2;
  var lastY = window.scrollY;
  var more = document.querySelector(".more");

  var update = function () {
    var line = window.innerHeight * 0.25;
    var active = -1;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i] && heads[i].getBoundingClientRect().top <= line) active = i; else break;
    }
    if (active !== current) {
      current = active;
      navs.forEach(function (nav) {
        var links = nav.querySelectorAll("a");
        for (var n = 0; n < links.length; n++) {
          if (n === active) links[n].setAttribute("aria-current", "location");
          else links[n].removeAttribute("aria-current");
        }
      });
    }
    if (pop) {
      var y = window.scrollY;
      var first = heads[0] ? heads[0].getBoundingClientRect().top : 0;
      var atEnd = more ? more.getBoundingClientRect().top < window.innerHeight : window.innerHeight + y > document.documentElement.scrollHeight - 320;
      if (first > window.innerHeight || atEnd) pop.classList.add("is-away");
      else if (y < lastY - 4) pop.classList.remove("is-away");
      else if (y > lastY + 4) pop.classList.add("is-away");
      if (pop.open && Math.abs(y - openedAt) > 240) pop.open = false;
      lastY = y;
    }
  };

  var openedAt = 0;
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener("resize", update);
  update();

  if (pop) {
    pop.addEventListener("toggle", function () { openedAt = window.scrollY; });
    var opener = document.querySelector(".meta-toc");
    if (opener) {
      opener.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        pop.classList.remove("is-away");
        pop.open = true;
        pop.querySelector("summary").focus();
      });
    }
    pop.addEventListener("click", function (e) {
      var a = e.target.closest(".toc a");
      if (!a) return;
      pop.open = false;
      var h = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
      if (h) {
        h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
      }
    });
    document.addEventListener("click", function (e) {
      if (pop.open && !pop.contains(e.target)) pop.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && pop.open) {
        pop.open = false;
        pop.querySelector("summary").focus();
      }
    });
  }
  // Scrollers are keyboard stops only while they actually scroll
  var scrollers = document.querySelectorAll(".code pre, .table-wrap");
  function markScrollers() {
    scrollers.forEach(function (el) {
      if (el.scrollWidth > el.clientWidth + 1) el.setAttribute("tabindex", "0");
      else el.removeAttribute("tabindex");
    });
  }
  markScrollers();
  window.addEventListener("resize", markScrollers);
})();
