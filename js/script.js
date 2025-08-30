// Simple front-end animations & interactivity

// Highlight input placeholder on typing
const searchBox = document.querySelector("main input");
searchBox.addEventListener("focus", () => {
  searchBox.placeholder = "Type your favorite food...";
});
searchBox.addEventListener("blur", () => {
  searchBox.placeholder = "Search for restaurant, cuisine or a dish";
});

// Animate header on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.background = "#b51e2a"; // darker red on scroll
    header.style.transition = "0.3s";
  } else {
    header.style.background = "#e23744";
  }
});

// Enter key action
searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    alert(`Searching for "${searchBox.value}"...`);
  }
});
