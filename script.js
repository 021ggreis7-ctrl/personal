// Número do WhatsApp centralizado: altere apenas aqui (somente dígitos, com DDI e DDD).
const WHATSAPP_NUMBER = "5592985218645";

function buildWhatsAppLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

// Botões de contato: mensagem definida em data-wa
document.querySelectorAll("[data-wa]").forEach(function (el) {
  el.href = buildWhatsAppLink(el.dataset.wa);
  el.target = "_blank";
  el.rel = "noopener noreferrer";
});

// Menu mobile
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.classList.toggle("no-scroll", open);
}

toggle.addEventListener("click", function () {
  setMenu(!nav.classList.contains("is-open"));
});
nav.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { setMenu(false); });
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") setMenu(false);
});

// Sombra no cabeçalho ao rolar
const header = document.querySelector(".header");
function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
