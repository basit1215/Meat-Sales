function startCounterAnimation() {
  const counters = document.querySelectorAll(".stat-value");

  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"));
    animateCounter(counter, target, 2000);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startCounterAnimation();
        observer.unobserve(entry.target);
      }
    });
  });

  const statsSection = document.querySelector(".stats-main-grid");
  if (statsSection) {
    observer.observe(statsSection);
  }
});
