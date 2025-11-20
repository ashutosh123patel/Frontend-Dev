const input = document.getElementById("productInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("productList");
let editingItem = null;

addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return;
    const li = document.createElement("li");
    li.innerHTML = `<span>${input.value}</span>
    <div>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
    </div>`;
    list.appendChild(li);
    input.value = "";
});

list.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    if (e.target.classList.contains("delete")) li.remove();

    if (e.target.classList.contains("edit")) {
        if (editingItem) saveEdit();
        const span = li.querySelector("span");
        const inp = document.createElement("input");
        inp.value = span.textContent;
        li.classList.add("editing");
        li.replaceChild(inp, span);
        inp.focus();
        editingItem = li;
    }
});

document.addEventListener("click", (e) => {
    if (editingItem && !editingItem.contains(e.target)) saveEdit();
});

function saveEdit() {
    const inp = editingItem.querySelector("input");
    const span = document.createElement("span");
    span.textContent = inp.value.trim() || "Unnamed";
    editingItem.replaceChild(span, inp);
    editingItem.classList.remove("editing");
    editingItem = null;
}
