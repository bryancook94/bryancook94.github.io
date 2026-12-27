// Bryan Cook — portfolio site
(function () {
  var now = new Date();

  var year = document.getElementById("year");
  if (year) year.textContent = now.getFullYear();

  var age = document.getElementById("age");
  if (age) age.textContent = now.getFullYear() - 1994;

  // Reveal panels as they scroll into view.
  var panels = document.querySelectorAll(".panel");
  if ("IntersectionObserver" in window) {
    panels.forEach(function (panel) {
      panel.style.opacity = "0";
      panel.style.transform = "translateY(18px)";
      panel.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    panels.forEach(function (panel) { observer.observe(panel); });
  }
})();
