window.addEventListener("scroll", function () {
  let navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");

    // Change font when scrolling
    document.querySelectorAll(".nav-menu a").forEach(link => {
      link.style.fontFamily = "Playfair Display, serif";
    });

  } else {
    navbar.classList.remove("scrolled");

    // Back to normal font
    document.querySelectorAll(".nav-menu a").forEach(link => {
      link.style.fontFamily = "Poppins, sans-serif";
    });
  }
});