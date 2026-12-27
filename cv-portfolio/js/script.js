// Navigation mobile
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "5" : "n";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "n";
}));
// Mode clair / sombre
const themeToggle = document.querySelector("#themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "Mode clair" : "Mode sombre";
});
// Animation des barres de compétences
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll(".track i").forEach(bar => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      observer.unobserve(entry.target);
    }
  });
});
const skillsSection = document.querySelector("#competences");
observer.observe(skillsSection);
// Validation côté client du formulaire (aucun envoi serveur)
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    formMessage.textContent = "Veuillez remplir correctement tous les champs.";
    contactForm.reportValidity();
    return;
  }
  formMessage.textContent = "Formulaire valide ! Pour envoyer réellement le message, un service serveur devra 
être connecté.";
  contactForm.reset();
});
document.querySelector("#year").textContent = new Date().getFullYear();
