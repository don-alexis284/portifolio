// Toggle navbar for mobile
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
// Show / Hide Gallery Photos
const toggleButton = document.getElementById("toggle-gallery");
const hiddenImages = document.querySelectorAll(".gallery-item.hidden");

toggleButton.addEventListener("click", () => {
  hiddenImages.forEach(item => {
    item.classList.toggle("hidden");
  });

  if (toggleButton.textContent === "See More Photos") {
    toggleButton.textContent = "See Less Photos";
  } else {
    toggleButton.textContent = "See More Photos";
  }
});
