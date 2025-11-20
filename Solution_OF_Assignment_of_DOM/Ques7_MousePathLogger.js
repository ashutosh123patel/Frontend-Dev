const box = document.getElementById("trackBox");
const coords = document.getElementById("coords");

box.addEventListener("mousemove", (e) => {
    coords.textContent = "X: " + e.clientX + " , Y: " + e.clientY;
});

box.addEventListener("dblclick", (e) => {
    let rect = box.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    const dot = document.createElement("div");
    dot.className = "dot";
    dot.style.left = x + "px";
    dot.style.top = y + "px";

    box.appendChild(dot);
});
