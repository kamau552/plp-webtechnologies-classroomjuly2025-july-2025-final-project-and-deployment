const images = [
    "/assets/images/blackpods.png",
    "/assets/images/Wireless-Earbuds-in-Four-Colors.png",
];

let currentIndex = 0;
const featureImage = document.getElementById("feature-image");
setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    featureImage.src = images[currentIndex];
}, 3000);

// Hamburger menu toggle 
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  // The nav-links element doesn't have an ID in your HTML
  // Let's select it by class instead
  const navLinks = document.querySelector(".nav-links");
  
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
});