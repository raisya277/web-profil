const btn = document.getElementById("darkModeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    btn.textContent = "Light Mode";
}

btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btn.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        btn.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

const skillSection = document.querySelector(".skill");
const fills = document.querySelectorAll(".fill");

const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      fills.forEach((fill) => {
        fill.style.width = fill.dataset.skill;
      });
      observer.unobserve(skillSection);
    }
  },
  { threshold: 0.5 }
);

observer.observe(skillSection);
