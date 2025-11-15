document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href === "#!") return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition - 60; // المسافة من الهيدر لو ثابت (عدّل الرقم)
      const duration = 700;
      let start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        const ease = progress / duration;
        window.scrollTo(0, startPosition + distance * ease);
        if (progress < duration) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  });
});



