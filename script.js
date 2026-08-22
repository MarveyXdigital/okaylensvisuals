const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const bookingForm = document.getElementById("bookingForm");
const revealElements = document.querySelectorAll(
  ".reveal-right, .reveal-left, .reveal-bounce",
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

revealElements.forEach((element) => revealObserver.observe(element));

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();
    const whatsappNumber = "2348150683595";

    const whatsappMessage = `Hello, I would like to book a photography session.

BOOKING DETAILS

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
Preferred Date: ${date || "Not specified"}
Message: ${message || "No additional message"}`;

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}