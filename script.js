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

const revealGroups = [
  { selector: ".section-heading", direction: "up" },
  { selector: ".service-card", direction: "up", stagger: true },
  { selector: ".about-visual", direction: "left" },
  { selector: ".about-copy", direction: "right" },
  { selector: ".process-grid article", direction: "up", stagger: true },
  { selector: ".project-card", direction: "up", stagger: true },
  { selector: ".quote-copy", direction: "left" },
  { selector: ".quote-form", direction: "right" }
];

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, {
  threshold: 0.14,
  rootMargin: "0px 0px -40px"
});

revealGroups.forEach(({ selector, direction, stagger }) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add("reveal");

    if (direction === "left") element.classList.add("reveal-left");
    if (direction === "right") element.classList.add("reveal-right");
    if (stagger) element.classList.add(`reveal-delay-${(index % 4) + 1}`);

    revealObserver.observe(element);
  });
});
