/*
  PRZED PUBLIKACJĄ: wklej tutaj pełny, bezpieczny link do koszyka Naffy,
  Easycart lub innej platformy. Bez linku przyciski pokazują wyłącznie
  informację demonstracyjną i nie uruchamiają płatności.
*/
const CHECKOUT_URL = "";

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Otwórz menu" : "Zamknij menu");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Otwórz menu");
      mainNav.classList.remove("is-open");
    });
  });
}

const demoDialog = document.querySelector("#demo-dialog");
const buyButtons = document.querySelectorAll(".buy-button");

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (CHECKOUT_URL.trim()) {
      try {
        const checkout = new URL(CHECKOUT_URL);
        if (checkout.protocol !== "https:") throw new Error("Link do płatności powinien używać HTTPS.");
        window.location.assign(checkout.href);
      } catch (error) {
        if (demoDialog?.showModal) {
          demoDialog.querySelector("#demo-title").textContent = "Sprawdź link do płatności";
          demoDialog.querySelector(".dialog-ok").textContent = "Zamknij";
          demoDialog.querySelector(".demo-dialog p").textContent = "W pliku script.js wstaw pełny, poprawny link HTTPS do koszyka.";
          demoDialog.showModal();
        }
      }
      return;
    }

    if (demoDialog?.showModal) demoDialog.showModal();
  });
});

const dialogOk = document.querySelector(".dialog-ok");
dialogOk?.addEventListener("click", () => demoDialog?.close());

const mobileOffer = document.querySelector(".mobile-offer");
const offerSection = document.querySelector("#oferta");
if (mobileOffer && offerSection && "IntersectionObserver" in window) {
  const offerObserver = new IntersectionObserver(([entry]) => {
    mobileOffer.classList.toggle("is-hidden", entry.isIntersecting);
  }, { threshold: 0.12 });
  offerObserver.observe(offerSection);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}
