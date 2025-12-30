// Mobile Menu Toggle
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

if (menuIcon && navLinks) {
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    // Optional: Change icon to 'X' when active
    menuIcon.innerHTML = navLinks.classList.contains("active") ? "&#10005;" : "&#9776;";
  });
}

// Close menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuIcon.innerHTML = "&#9776;";
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".gallery-track");

  if (!track) return;

  const gap = 30;
  let isAnimating = false;

  function getSlideWidth() {
    const slide = track.children[0];
    return slide.offsetWidth + gap;
  }

  function slideNext() {
    if (isAnimating) return;
    isAnimating = true;

    const slideWidth = getSlideWidth();

    track.style.transition = "transform 0.9s ease-in-out";
    track.style.transform = `translateX(-${slideWidth}px)`;

    track.addEventListener(
      "transitionend",
      () => {
        // Move first slide to the end
        track.appendChild(track.children[0]);

        // Instantly reset position
        track.style.transition = "none";
        track.style.transform = "translateX(0)";

        // Allow next animation
        isAnimating = false;
      },
      { once: true }
    );
  }

  setInterval(slideNext, 3200);
});
