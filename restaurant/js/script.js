const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#nav");
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);
const dateInput = document.querySelector("#booking-date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = document.querySelector("#guest-name").value.trim();
  const date = dateInput.value;
  const guests = Number(document.querySelector("#guests").value);
  const feedback = document.querySelector("#booking-feedback");
  if (
    !form.checkValidity() ||
    name.length < 2 ||
    date < localToday ||
    guests < 1 ||
    guests > 12
  ) {
    feedback.textContent =
      "Vérifiez le nom, choisissez une date valide et indiquez entre 1 et 12 personnes.";
    form.reportValidity();
    return;
  }
  feedback.textContent = `Merci ${name} ! Votre demande pour ${guests} personne(s) le ${date} est prête. Ceci
est une démonstration, aucune réservation réelle n'est envoyée.`;
  form.reset();
  dateInput.min = localToday;
});
