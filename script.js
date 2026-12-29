
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("applicationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const formData = new FormData(this);
  const applicant = Object.fromEntries(formData.entries());

  document.getElementById("message").textContent =
    "Your form is complete, but online submission is not yet connected to a server. Your information has not been sent or saved. Please contact the programme administrator for registration.";

  console.log("Application preview:", applicant);
});
