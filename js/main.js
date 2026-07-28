document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      const isOpen = mobileMenu.classList.contains("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.remove("open"));
    });
  }

  document.querySelectorAll("[data-clinic-name]").forEach((el) => (el.textContent = CLINIC.name));
  document.querySelectorAll("[data-clinic-tagline]").forEach((el) => (el.textContent = CLINIC.tagline));
  document.querySelectorAll("[data-clinic-location]").forEach((el) => (el.textContent = CLINIC.location));
  document.querySelectorAll("[data-clinic-phone]").forEach((el) => (el.textContent = CLINIC.phoneDisplay));
  document.querySelectorAll("[data-clinic-hours]").forEach((el) => (el.textContent = CLINIC.hours));
  document.querySelectorAll("[data-clinic-modality]").forEach((el) => (el.textContent = CLINIC.modality));
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.href = whatsappLink();
  });
  document.querySelectorAll("[data-brand-icon]").forEach((el) => {
    el.innerHTML = BRAND_ICON_SVG;
  });
  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.mapsQuery)}`;
  });

  renderAreasList();
});

function renderAreasList() {
  const list = document.getElementById("areasList");
  if (!list) return;

  list.innerHTML = AREAS.map(
    (area) => `
    <a class="area-row" href="area.html?id=${area.id}">
      <span class="area-tag">${area.tag}</span>
      <span class="area-arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
      </span>
      <p>${area.cardDesc}</p>
    </a>`
  ).join("");
}
