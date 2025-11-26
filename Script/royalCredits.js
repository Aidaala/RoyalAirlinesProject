document.querySelectorAll(".toggle-header").forEach((btn) => {
    btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        btn.classList.toggle("active");

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
    });
});
