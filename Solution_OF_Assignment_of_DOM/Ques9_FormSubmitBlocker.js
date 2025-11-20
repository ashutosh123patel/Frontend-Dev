const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");

const nameErr = document.getElementById("nameErr");
const emailErr = document.getElementById("emailErr");
const passErr = document.getElementById("passErr");
const success = document.getElementById("success");

function validate() {
    let valid = true;

    nameErr.textContent = "";
    emailErr.textContent = "";
    passErr.textContent = "";

    if (nameInput.value.trim() === "") {
        nameErr.textContent = "Name is required";
        valid = false;
    }
    if (!emailInput.value.includes("@") || emailInput.value.trim() === "") {
        emailErr.textContent = "Enter a valid email";
        valid = false;
    }
    if (passInput.value.trim().length < 6) {
        passErr.textContent = "Password must be at least 6 characters";
        valid = false;
    }

    return valid;
}

form.addEventListener("submit", (e) => {
    if (!validate()) {
        e.preventDefault();
        success.style.display = "none";
    } else {
        e.preventDefault();
        success.style.display = "block";
    }
});

nameInput.addEventListener("input", validate);
emailInput.addEventListener("input", validate);
passInput.addEventListener("input", validate);
