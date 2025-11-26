const animatedElements = document.querySelectorAll(
  ".reveal"
);

window.addEventListener("load", () => {
    animatedElements.forEach(el => el.classList.remove("visible"));
    setTimeout(handleScroll, 50);
});

function handleScroll() {
  const windowHeight = window.innerHeight;

  animatedElements.forEach(el => {
    const rect = el.getBoundingClientRect();

    const inView =
      rect.top < windowHeight - 80 &&
      rect.bottom > 0;

    const fullyBelow = rect.top > windowHeight + 80;
    const fullyAbove = rect.bottom < -80;

    if (inView && !el.classList.contains("visible")) {
      el.classList.add("visible");
    }

    if (!inView && (fullyBelow || fullyAbove)) {
      el.classList.remove("visible");
    }
  });
}

handleScroll();
window.addEventListener("scroll", handleScroll);
