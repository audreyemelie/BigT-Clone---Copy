// creating variables
let navLinks = document.querySelector(".nav-links");
let hamburgerBtn = document.querySelector(".hamburger-menu");

// creating function to tioggle the nav
function toggleNav() {
  navLinks.classList.toggle("show");
}

// adding an event listeener to hamb btn
hamburgerBtn.addEventListener("click", toggleNav);
