"use strict";

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

if (header && menuToggle && navigation) {
  const mobileLayout = window.matchMedia("(max-width: 48rem)");

  function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    navigation.hidden = mobileLayout.matches && !open;
  }

  function updateLayout() {
    const focusedElement = document.activeElement;
    menuToggle.hidden = !mobileLayout.matches;
    setMenu(false);

    if (mobileLayout.matches && navigation.contains(focusedElement)) {
      menuToggle.focus();
    } else if (!mobileLayout.matches && focusedElement === menuToggle) {
      navigation.querySelector("a")?.focus();
    }
  }

  header.classList.add("menu-ready");
  updateLayout();
  mobileLayout.addEventListener("change", updateLayout);

  menuToggle.addEventListener("click", () => setMenu(navigation.hidden));

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || !mobileLayout.matches) return;

    setMenu(false);
    document.querySelector(link.hash)?.focus({ preventScroll: true });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
