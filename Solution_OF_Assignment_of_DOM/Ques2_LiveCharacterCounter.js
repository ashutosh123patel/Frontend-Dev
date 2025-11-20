const textBox = document.getElementById("textBox");
const counter = document.getElementById("counter");
const resetBtn = document.getElementById("resetBtn");
let max = 100;

textBox.addEventListener("keypress", (e) => {
    if (textBox.value.length >= max) e.preventDefault();
});

textBox.addEventListener("input", () => {
    let remaining = max - textBox.value.length;
    counter.textContent = remaining + " characters left";

    counter.classList.remove("yellow", "red");

    if (remaining <= 20 && remaining > 0) counter.classList.add("yellow");
    if (remaining <= 0) counter.classList.add("red");
});

resetBtn.addEventListener("click", () => {
    textBox.value = "";
    counter.textContent = max + " characters left";
    counter.classList.remove("yellow", "red");
});
