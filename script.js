const toggle = document.getElementById("menuToggle");
const nav = document.querySelector(".mtv-navbar");

// Hamburger menu toggle
toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Dropdown toggle for mobile
document.querySelectorAll(".has-dropdown > a").forEach((item) => {
  item.addEventListener("click", function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      this.parentElement.classList.toggle("open"); // Toggle dropdown
    }
  });
});

document.querySelectorAll(".has-flyout > a").forEach((item) => {
  item.addEventListener("click", function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault(); 
      this.parentElement.classList.toggle("open"); // Toggle flyout
    }
  });
});
