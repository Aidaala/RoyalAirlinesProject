const header = document.querySelector(".toggle-header");
const content = document.querySelector(".toggle-content");

header.addEventListener("click", () => {
    header.classList.toggle("active");
    content.style.display = content.style.display === "block" ? "none" : "block";
});

const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        document.querySelectorAll(".rules-box").forEach(box => box.style.display = "none");
        document.getElementById(tab.dataset.tab).style.display = "block";
    });

    const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        document.querySelectorAll(".rules-box").forEach(box => box.style.display = "none");
        document.getElementById(tab.dataset.tab).style.display = "block";
    });
});

});