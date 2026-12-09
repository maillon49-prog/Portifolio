/* Portfólio Maillon Andrade — interações discretas sem dependências */
(() => {
  "use strict";
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const progress = document.getElementById("scroll-progress");
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  function closeMenu() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const opening = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(opening));
      menuToggle.setAttribute("aria-label", opening ? "Fechar menu" : "Abrir menu");
      mobileNav.hidden = !opening;
    });
    mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", e => {
      if (!mobileNav.hidden && !mobileNav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 990) closeMenu(); }, {passive:true});
  }

  if (progress) {
    let pending = false;
    function updateProgress() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + "%";
      pending = false;
    }
    window.addEventListener("scroll", () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(updateProgress);
    }, {passive:true});
    window.addEventListener("resize", updateProgress, {passive:true});
    updateProgress();
  }

  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting);
      if (!visible.length) return;
      visible.sort((a,b) => b.intersectionRatio - a.intersectionRatio);
      const sectionId = "#" + visible[0].target.id;
      navLinks.forEach(link => {
        const active = link.getAttribute("href") === sectionId;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, {rootMargin:"-22% 0px -55% 0px",threshold:[0,.15,.4]});
    ["inicio","projeto-destaque","projetos","sobre","tecnologias"].forEach(id => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window) || media.matches) return;
  const elements = document.querySelectorAll(".section-heading,.featured-card,.project-card,.about-copy,.about-panel,.skill-card,.learning-banner,.contact-card");
  if (!elements.length) return;
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        reveal.unobserve(entry.target);
      }
    });
  }, {threshold:.03,rootMargin:"0px 0px -20px 0px"});
  elements.forEach((element,index) => {
    element.classList.add("reveal-item");
    element.style.setProperty("--delay", Math.min((index % 4) * 65, 195) + "ms");
    reveal.observe(element);
  });
  document.documentElement.classList.add("motion-ready");
  media.addEventListener("change", e => {
    if (!e.matches) return;
    reveal.disconnect();
    document.documentElement.classList.remove("motion-ready");
  });
})();
