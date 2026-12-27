const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const quoteForm = document.querySelector("#quoteForm");
const formStatus = document.querySelector(".form-status");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(quoteForm);
  const name = formData.get("name").trim();
  formStatus.textContent = `Obrigado, ${name}! Esta é uma demonstração. Conecte o formulário a seu e-mail ou WhatsApp antes de publicar.`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
