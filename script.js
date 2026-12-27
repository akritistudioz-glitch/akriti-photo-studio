// Add your live payment details here after your Razorpay account and UPI are ready.
const PAYMENT_CONFIG = {
  razorpayPaymentLink: "https://rzp.io/rzp/40IerCeb",
  upiId: ""                // Example: yourname@bank
};

const STUDIO_WHATSAPP = "918825259842";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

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
  window.open(`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

const razorpayButton = document.getElementById("razorpayButton");
razorpayButton.addEventListener("click", event => {
  if (!PAYMENT_CONFIG."https://rzp.io/rzp/40IerCeb", ) {
    event.preventDefault();
    alert("Razorpay payment link abhi add nahi hua hai. Studio se booking amount confirm karne ke baad script.js mein payment link add karein.");
    return;
  }
  razorpayButton.href = PAYMENT_CONFIG.razorpayPaymentLink; "https://rzp.io/rzp/40IerCeb",
});

const upiButton = document.getElementById("upiButton");
upiButton.addEventListener("click", event => {
  if (!PAYMENT_CONFIG.upiId) {
    event.preventDefault();
    alert("UPI ID abhi add nahi hui hai. Apni verified UPI ID script.js mein add karein.");
    return;
  }
  upiButton.href = `upi://pay?pa=${encodeURIComponent(PAYMENT_CONFIG.upiId)}&pn=${encodeURIComponent("Akriti Photo Studio")}&cu=INR`;
});
