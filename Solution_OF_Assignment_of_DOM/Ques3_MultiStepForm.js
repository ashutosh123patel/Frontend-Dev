const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const summaryStep = document.getElementById("summaryStep");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passInput = document.getElementById("passInput");
const summary = document.getElementById("summary");

document.getElementById("next1").addEventListener("click", () => {
    if (nameInput.value.trim() === "") return;
    step1.classList.remove("active");
    step2.classList.add("active");
});

document.getElementById("back1").addEventListener("click", () => {
    step2.classList.remove("active");
    step1.classList.add("active");
});

document.getElementById("next2").addEventListener("click", () => {
    if (emailInput.value.trim() === "" || !emailInput.value.includes("@")) return;
    step2.classList.remove("active");
    step3.classList.add("active");
});

document.getElementById("back2").addEventListener("click", () => {
    step3.classList.remove("active");
    step2.classList.add("active");
});

document.getElementById("finishBtn").addEventListener("click", () => {
    if (passInput.value.trim().length < 4) return;
    step3.classList.remove("active");
    summaryStep.classList.add("active");
    summary.innerHTML = 
        "Name: " + nameInput.value + "<br>" +
        "Email: " + emailInput.value + "<br>" +
        "Password: " + passInput.value;
});
