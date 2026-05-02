const revealTargets = document.querySelectorAll(".panel, .kpi, .timeline-item");

revealTargets.forEach((element) => element.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealTargets.forEach((element) => observer.observe(element));

const footerCopy = document.getElementById("footer-copy");
const year = new Date().getFullYear();
footerCopy.textContent = `RetailIQ project website for Data Analyst and Business Analyst career growth | ${year}`;
