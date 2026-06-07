const themeToggle = document.querySelector("#themeToggle");
const typingTarget = document.querySelector(".typing-target");
const revealItems = document.querySelectorAll(".reveal");
const projectCards = document.querySelectorAll(".project-card");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function changeTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "L" : "T";
  showToast(isDark ? "Dark theme on" : "Light theme on");
}

function typeHeadline() {
  const fullText = typingTarget.dataset.text;
  let index = 0;
  typingTarget.textContent = "";

  const typeNext = () => {
    typingTarget.textContent = fullText.slice(0, index);
    index += 1;

    if (index <= fullText.length) {
      setTimeout(typeNext, 70);
    }
  };

  typeNext();
}

function setActiveProject(card) {
  projectCards.forEach((item) => item.classList.remove("is-active"));
  card.classList.add("is-active");
}

let observer = null;

if ("IntersectionObserver" in window) {
  observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          activeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );
}

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  typeHeadline();
  revealItems.forEach((item) => {
    if (observer) {
      observer.observe(item);
    } else {
      item.classList.add("visible");
    }
  });
});

themeToggle.addEventListener("click", changeTheme);
projectCards.forEach((card) => {
  card.addEventListener("mouseenter", () => setActiveProject(card));
  card.addEventListener("focusin", () => setActiveProject(card));
  card.addEventListener("click", () => {
    setActiveProject(card);
    showToast(card.querySelector("h3").textContent + " selected");
  });
});
