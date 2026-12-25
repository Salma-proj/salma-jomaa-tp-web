const themeButton = document.querySelector("#theme-toggle");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const backTop = document.querySelector("#back-top");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeButton.textContent = document.body.classList.contains("dark")
    ? "Mode clair"
    : "Mode sombre";
});
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
window.addEventListener("scroll", () => {
  backTop.style.display = window.scrollY > 350 ? "block" : "none";
});
backTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector("#form-feedback");
  if (!form.checkValidity()) {
    feedback.textContent =
      "Veuillez remplir correctement tous les champs (message : 10 caractères minimum).";
    form.reportValidity();
    return;
  }
  feedback.textContent =
    "Formulaire valide ! Pour un envoi réel, connectez-le à un service ou à un serveur.";
  form.reset();
});
