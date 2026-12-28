
const PAYMENT_CONFIG = {
  razorpayPaymentLink: "https://rzp.io/rzp/40IerCeb",
  upiId: "8825259842-2@ybl"
};

const STUDIO_WHATSAPP = "918825259842";

// Current Year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// WhatsApp Booking Form
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const data = new FormData(bookingForm);

  const message = [
    "NEW BOOKING REQUEST",
    "Akriti Photo Studio",
    "",
    "Customer Name: " + data.get("name"),
    "Mobile Number: " + data.get("phone"),
    "Service: " + data.get("service"),
    "Event Date: " + (data.get("date") || "Not decided"),
    "Event Location: " + (data.get("location") || "Not provided"),
    "Additional Details: " + (data.get("message") || "None")
  ].join("\n");

  const whatsappURL =
    "https://api.whatsapp.com/send?phone=" +
    STUDIO_WHATSAPP +
    "&text=" +
    encodeURIComponent(message);

  window.location.assign(whatsappURL);
});

// Razorpay Payment Button
const razorpayButton = document.getElementById("razorpayButton");

razorpayButton.addEventListener("click", event => {
  event.preventDefault();
  window.location.href = PAYMENT_CONFIG.razorpayPaymentLink;
});

// UPI Payment Button
const upiButton = document.getElementById("upiButton");

upiButton.addEventListener("click", event => {
  if (!PAYMENT_CONFIG.upiId) {
    event.preventDefault();
    alert("UPI ID not available.");
    return;
  }

  upiButton.href =
    `upi://pay?pa=${encodeURIComponent(PAYMENT_CONFIG.upiId)}&pn=${encodeURIComponent("Akriti Photo Studio")}&cu=INR`;
});
