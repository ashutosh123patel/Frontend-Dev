const images = document.querySelectorAll(".img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalContent = document.getElementById("modalContent");

images.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
    });
});

modal.addEventListener("click", () => {
    modal.style.display = "none";
});

modalContent.addEventListener("click", (e) => {
    e.stopPropagation();
});
