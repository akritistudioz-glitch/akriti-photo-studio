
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

mainNav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// WhatsApp Booking Form
document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const lines = [
    "Hello Akriti Photo Studio, I want to enquire about a booking.",
    `Name: ${data.get("name")}`,
    `Mobile: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Event date: ${data.get("date") || "Not decided"}`,
    `Event location: ${data.get("location") || "Not provided"}`,
    `Details: ${data.get("message") || "None"}`
  ];

  window.open(
    `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`,
    "_blank"
  );
});

// Razorpay Payment Button
const razorpayButton = document.getElementById("razorpayButton");

razorpayButton.addEventListener("click", event => {
  event.preventDefault();

  if (!PAYMENT_CONFIG.razorpayPaymentLink) {
    alert("Razorpay payment link not available.");
    return;
  }

  window.location.href = PAYMENT_CONFIG.razorpayPaymentLink;
});

// UPI Payment Button
const upiButton = document.getElementById("upiButton");

upiButton.addEventListener("click", event => {
  if (!PAYMENT_CONFIG.upiId) {
    event.preventDefault();
    alert("Verified UPI ID abhi add nahi hui hai.");
    return;
  }

  upiButton.href =
    `upi://pay?pa=${encodeURIComponent(PAYMENT_CONFIG.upiId)}&pn=${encodeURIComponent("Akriti Photo Studio")}&cu=INR`;
});
