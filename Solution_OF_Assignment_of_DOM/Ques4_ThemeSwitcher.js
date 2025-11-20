const body = document.body;
document.getElementById("lightBtn").addEventListener("click", () => {
    body.setAttribute("class", "light");
    body.setAttribute("data-theme", "light");
});
document.getElementById("darkBtn").addEventListener("click", () => {
    body.setAttribute("class", "dark");
    body.setAttribute("data-theme", "dark");
});
document.getElementById("blueBtn").addEventListener("click", () => {
    body.setAttribute("class", "blue");
    body.setAttribute("data-theme", "blue");
});
