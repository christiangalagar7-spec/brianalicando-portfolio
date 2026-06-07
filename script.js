const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    message.textContent = "Thank you for your message. I will contact you soon!";
    contactForm.reset();
  });
}

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach(function(element) {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);