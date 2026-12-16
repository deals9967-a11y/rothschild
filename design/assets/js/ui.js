/* ==========================================================================
   ROTHSCHILD BROTHERHOOD — SHARED UI BEHAVIOURS (mockups)
   design/assets/js/ui.js

   Small, dependency-free behaviours shared by every page mockup:
   - mobile navigation drawer (burger toggle, Escape key, scroll lock)
   - floating WhatsApp button (desktop): appears after 5 s or 25 % scroll
   - mobile action bar: appears after 30 % scroll
   - cookie consent banner: open on load, dismissible
   Production replaces this with React components in Next.js.
   ========================================================================== */
(function () {
  "use strict";

  var d = document;
  var body = d.body;

  /* ------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------ */
  var toggle = d.querySelector(".nav-toggle");
  var drawer = d.querySelector(".mobile-nav");

  function setNav(open) {
    if (!toggle || !drawer) { return; }
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.classList.toggle("is-open", open);
    body.classList.toggle("nav-open", open);
    body.style.overflow = open ? "hidden" : "";
  }

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) { setNav(false); }
    });
    d.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { setNav(false); }
    });
  }

  /* ------------------------------------------------------------------
     Scroll behaviours — floating WhatsApp (desktop) + mobile action bar
     ------------------------------------------------------------------ */
  var waFloat = d.querySelector(".wa-float");
  var mobileBar = d.querySelector(".mobile-bar");
  var ticking = false;

  function onScroll() {
    if (ticking) { return; }
    ticking = true;
    window.requestAnimationFrame(function () {
      var docHeight = d.documentElement.scrollHeight - window.innerHeight;
      var progress = docHeight > 0 ? window.scrollY / docHeight : 0;

      /* WhatsApp fades in after 5 seconds (timer below) or 25 % scroll */
      if (waFloat && (window.scrollY > 480 || progress >= 0.25)) {
        waFloat.classList.add("is-visible");
      }
      /* Mobile bar appears after 30 % scroll */
      if (mobileBar && progress >= 0.3) {
        mobileBar.classList.add("is-visible");
      }
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Floating WhatsApp: also appear after 5 s of any interaction/reading */
  if (waFloat) {
    window.setTimeout(function () {
      waFloat.classList.add("is-visible");
    }, 5000);
  }

  /* ------------------------------------------------------------------
     Cookie consent banner (mockup behaviour — no persistence)
     ------------------------------------------------------------------ */
  var cookieBanner = d.querySelector(".cookie-banner");

  function openCookie() {
    if (!cookieBanner) { return; }
    cookieBanner.classList.add("is-open");
    body.classList.add("cookie-open");
  }
  function closeCookie() {
    if (!cookieBanner) { return; }
    cookieBanner.classList.remove("is-open");
    body.classList.remove("cookie-open");
  }

  if (cookieBanner) {
    window.setTimeout(openCookie, 600);

    var accept = cookieBanner.querySelector("[data-cookie-accept]");
    var reject = cookieBanner.querySelector("[data-cookie-reject]");
    if (accept) { accept.addEventListener("click", closeCookie); }
    if (reject) { reject.addEventListener("click", closeCookie); }

    /* Footer "Cookie settings" reopens the banner */
    d.querySelectorAll("[data-cookie-open]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openCookie();
        window.scrollTo({ top: d.documentElement.scrollHeight, behavior: "smooth" });
      });
    });
  }
})();
