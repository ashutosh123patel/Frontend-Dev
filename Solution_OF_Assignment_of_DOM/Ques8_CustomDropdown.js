const btn = document.getElementById("dropBtn");
const options = document.getElementById("options");
const items = document.querySelectorAll(".option");

btn.addEventListener("click", () => {
    options.style.display = options.style.display === "block" ? "none" : "block";
});

items.forEach(opt => {
    opt.addEventListener("click", () => {
        btn.textContent = opt.textContent;
        options.style.display = "none";
    });
});

document.addEventListener("click", (e) => {
    if (!btn.contains(e.target) && !options.contains(e.target)) {
        options.style.display = "none";
    }
}, true);
