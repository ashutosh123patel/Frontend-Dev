const form = document.getElementById("studentForm");

function validate(input, regex, msgBox, message) {
    if (regex.test(input.value)) {
        input.classList.remove("error");
        input.classList.add("success");
        msgBox.innerText = "";
        return true;
    }
    input.classList.add("error");
    input.classList.remove("success");
    msgBox.innerText = message;
    return false;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");

    const nameMsg = document.getElementById("nameMsg");
    const emailMsg = document.getElementById("emailMsg");
    const phoneMsg = document.getElementById("phoneMsg");
    const passMsg = document.getElementById("passMsg");

    const v1 = validate(name, /^[A-Za-z ]+$/, nameMsg, "Name must contain alphabets only");
    const v2 = validate(email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/, emailMsg, "Invalid email");
    const v3 = validate(phone, /^\d{10}$/, phoneMsg, "Phone must be 10 digits");
    const v4 = validate(password, /^(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{6,}$/, passMsg, "Password must contain uppercase, number, special character");

    if (v1 && v2 && v3 && v4) alert("Form submitted successfully");
});
