/* Progressive enhancement only: navigation toggle and reveal-on-scroll. */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  var dropdowns = document.querySelectorAll(".nav-dropdown");
  document.addEventListener("click", function (event) {
    dropdowns.forEach(function (dropdown) {
      if (!dropdown.contains(event.target)) dropdown.open = false;
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    dropdowns.forEach(function (dropdown) {
      if (dropdown.open) {
        dropdown.open = false;
        dropdown.querySelector("summary").focus();
      }
    });
  });

  const prompt = document.getElementById("install-dialog");
  if (prompt?.showModal) {
    document.querySelectorAll("[data-install]").forEach(link => link.addEventListener("click", event => {
      event.preventDefault();
      prompt.showModal();
    }));
    prompt.querySelector("[data-try]").addEventListener("click", () => prompt.close());
  }
  const zoom = document.getElementById("zoom");
  if (zoom?.showModal) {
    document.querySelectorAll("[data-zoom]").forEach(link => link.addEventListener("click", event => {
      event.preventDefault();
      const image = zoom.querySelector("img");
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      zoom.setAttribute("aria-label", image.alt);
      zoom.showModal();
    }));
  }
  for (const dialog of document.querySelectorAll("dialog")) {
    dialog.addEventListener("click", event => {
      if(event.target === dialog) dialog.close();
    });
  }
  const demo = document.querySelector("#check");
  document.querySelectorAll("[data-try]").forEach(link => {
    if (demo) link.addEventListener("click", () => demo.scrollIntoView());
  });

  var reveals = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach(function (el) {
      el.classList.add("in-view");
    });
    return;
  }
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
  );
  reveals.forEach(function (el) {
    observer.observe(el);
  });
})();
