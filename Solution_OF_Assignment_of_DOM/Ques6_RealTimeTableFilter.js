const searchBox = document.getElementById("searchBox");
const rows = document.querySelectorAll("#studentTable tr");
const noResult = document.getElementById("noResult");

searchBox.addEventListener("input", () => {
    let value = searchBox.value.toLowerCase();
    let visibleCount = 0;

    rows.forEach(row => {
        let text = row.textContent.toLowerCase();
        if (text.includes(value)) {
            row.style.display = "";
            visibleCount++;
        } else {
            row.style.display = "none";
        }
    });

    noResult.style.display = visibleCount === 0 ? "block" : "none";
});
