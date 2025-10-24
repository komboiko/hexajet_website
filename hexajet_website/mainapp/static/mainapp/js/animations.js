document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".animate-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "scale(1.1)";
      btn.style.boxShadow = "0 0 15px rgba(255, 255, 255, 0.6)";
      btn.style.transition = "all 0.3s ease";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
    });
  });
});
