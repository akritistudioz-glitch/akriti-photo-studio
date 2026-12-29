
"use strict";

/* =========================================
   AKRITI PHOTO STUDIO - MAIN SCRIPT
   ========================================= */

/* PAYMENT CONFIGURATION */

const PAYMENT_CONFIG = {
  razorpayPaymentLink: "https://rzp.io/rzp/40IerCeb",
  upiId: "8825259842-2@ybl",
  studioName: "Akriti Photo Studio"
};

const STUDIO_WHATSAPP = "918825259842";


/* =========================================
   SAFE ELEMENT HELPER
   ========================================= */

function getElement(id) {
  return document.getElementById(id);
}


/* =========================================
   CURRENT YEAR
   ========================================= */

const yearElement = getElement("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   MOBILE NAVIGATION
   ========================================= */

const menuToggle = getElement("menuToggle");
const mainNav = getElement("mainNav");

if (menuToggle && mainNav) {

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      mainNav.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });

  document.addEventListener("click", event => {

    if (
      mainNav.classList.contains("open") &&
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {

      mainNav.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });

}


/* =========================================
   WHATSAPP BOOKING FORM
   ========================================= */

const bookingForm = getElement("bookingForm");

if (bookingForm) {

  bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!bookingForm.reportValidity()) {
      return;
    }

    const data = new FormData(bookingForm);

    const customerName = String(
      data.get("name") || ""
    ).trim();

    const mobile = String(
      data.get("phone") || ""
    ).trim();

    const service = String(
      data.get("service") || ""
    ).trim();

    const eventDate = String(
      data.get("date") || ""
    ).trim();

    const location = String(
      data.get("location") || ""
    ).trim();

    const details = String(
      data.get("message") || ""
    ).trim();


    /* Indian Mobile Number Validation */

    const cleanMobile = mobile.replace(/\D/g, "");

    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {

      alert(
        "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।"
      );

      return;

    }


    /* Booking Message */

    const message = [

      "NEW BOOKING REQUEST",

      PAYMENT_CONFIG.studioName,

      "",

      "Customer Name: " + customerName,

      "Mobile Number: " + cleanMobile,

      "Service: " + service,

      "Event Date: " + (eventDate || "Not decided"),

      "Event Location: " + (location || "Not provided"),

      "Additional Details: " + (details || "None"),

      "",

      "Please contact me regarding this booking."

    ].join("\n");


    const whatsappURL =
      "https://api.whatsapp.com/send?phone=" +
      STUDIO_WHATSAPP +
      "&text=" +
      encodeURIComponent(message);


    window.location.assign(whatsappURL);

  });

}


/* =========================================
   RAZORPAY PAYMENT
   ========================================= */

const razorpayButton = getElement("razorpayButton");

if (razorpayButton) {

  razorpayButton.addEventListener("click", event => {

    event.preventDefault();

    if (!PAYMENT_CONFIG.razorpayPaymentLink) {

      alert("Payment link is currently unavailable.");

      return;

    }

    window.location.assign(
      PAYMENT_CONFIG.razorpayPaymentLink
    );

  });

}


/* =========================================
   UPI PAYMENT
   ========================================= */

const upiButton = getElement("upiButton");

if (upiButton) {

  const upiURL =
    "upi://pay?" +
    "pa=" + encodeURIComponent(PAYMENT_CONFIG.upiId) +
    "&pn=" + encodeURIComponent(PAYMENT_CONFIG.studioName) +
    "&cu=INR";

  upiButton.href = upiURL;

}


/* =========================================
   END OF MAIN SCRIPT
   ========================================= */
