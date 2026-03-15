// Scroll Animation
const sections = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 100) {
      section.classList.add("active");
    }
  });
});

// Contact Form Alert
document.querySelector(".contact-form")
.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
});
