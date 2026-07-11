const notaryEmail = "hemanarain.mobile.notary@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const dateInput = document.getElementById("apptDate");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().split("T")[0];

document.getElementById("appointmentForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("apptName").value.trim();
  const phone = document.getElementById("apptPhone").value.trim();
  const email = document.getElementById("apptEmail").value.trim();
  const date = document.getElementById("apptDate").value;
  const time = document.getElementById("apptTime").value;
  const location = document.getElementById("apptLocation").value.trim();
  const details = document.getElementById("apptDetails").value.trim();

  const subject = `Mobile Notary Appointment Request - ${name}`;
  const body = [
    "Hello Hema,",
    "",
    "I would like to request a mobile notary appointment.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Preferred date: ${date}`,
    `Preferred time: ${time}`,
    `Location/Borough: ${location}`,
    "",
    "Document type and appointment details:",
    details,
    "",
    "Please let me know your availability and total fee.",
    "",
    "Thank you."
  ].join("\n");

  window.location.href = `mailto:${notaryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById("inquiryForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("inqName").value.trim();
  const email = document.getElementById("inqEmail").value.trim();
  const subjectText = document.getElementById("inqSubject").value.trim();
  const message = document.getElementById("inqMessage").value.trim();

  const subject = `${subjectText} - ${name}`;
  const body = [
    "Hello Hema,",
    "",
    message,
    "",
    `Name: ${name}`,
    `Reply email: ${email}`
  ].join("\n");

  window.location.href = `mailto:${notaryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
