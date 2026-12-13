// Shatha Alhujaili · Data Analyst Portfolio — navigation, active section and screenshot lightbox
(function () {
  "use strict";

  // mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  function closeMenu() {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });

  // highlight the section currently in view
  var navAnchors = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]'));
  var map = {};
  navAnchors.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var groups = { "case-1": "airport", "case-2": "airport", "case-3": "airport", workflow: "more" };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = groups[en.target.id] || en.target.id;
        navAnchors.forEach(function (a) { a.classList.remove("active"); });
        if (map[id]) map[id].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  // lightbox for screenshots
  var box = document.getElementById("lightbox");
  var boxImg = box.querySelector("img");
  var boxCap = box.querySelector(".lightbox-caption");
  var closeBtn = box.querySelector(".lightbox-close");
  var lastFocus = null;
  function openBox(btn) {
    var img = btn.querySelector("img");
    var cap = btn.parentElement.querySelector("figcaption");
    boxImg.src = btn.getAttribute("data-full");
    boxImg.alt = img ? img.alt : "";
    boxCap.textContent = cap ? cap.textContent : "";
    lastFocus = btn;
    box.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }
  function closeBox() {
    box.hidden = true;
    boxImg.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll(".zoom").forEach(function (btn) {
    btn.addEventListener("click", function () { openBox(btn); });
  });
  closeBtn.addEventListener("click", closeBox);
  box.addEventListener("click", function (e) { if (e.target === box) closeBox(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !box.hidden) closeBox();
    if (e.key === "Escape" && links.classList.contains("open")) closeMenu();
  });

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
