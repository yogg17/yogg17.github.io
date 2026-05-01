const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 120) {
        scrollBtn.classList.remove("d-none");
    } else {
        scrollBtn.classList.add("d-none");
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});