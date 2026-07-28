document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const area = AREAS.find((a) => a.id === id) || AREAS[0];

  document.title = `${area.heroTitle} — ${CLINIC.name} Fisioterapia`;

  document.getElementById("areaTitle").textContent = area.heroTitle;
  document.getElementById("areaLead").textContent = area.heroLead;

  document.getElementById("indicationsList").innerHTML = area.indications
    .map((item) => `<li>${item}</li>`)
    .join("");

  document.getElementById("howItWorksText").textContent = area.howItWorks;
  document.getElementById("whatToExpectText").textContent = area.whatToExpect;

  document.getElementById("priceEval").textContent = `Avaliação a partir de ${area.priceEval}`;
  document.getElementById("priceSession").textContent = `Sessões a partir de ${area.priceSession}`;

  const whatsappBtn = document.getElementById("whatsappBtn");
  if (whatsappBtn) whatsappBtn.href = whatsappLink(area.tag);
});
