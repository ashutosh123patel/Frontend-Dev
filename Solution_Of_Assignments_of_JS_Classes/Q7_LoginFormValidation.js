const form = document.getElementById("loginForm");
const output = document.getElementById("output");

function validate(input, regex, msgBox, message) {
    if (regex.test(input.value)) {
        input.classList.add("success");
        input.classList.remove("error");
        msgBox.innerText = "";
        return true;
    }
    input.classList.add("error");
    input.classList.remove("success");
    msgBox.innerText = message;
    return false;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username");
    const password = document.getElementById("password");

    const userMsg = document.getElementById("userMsg");
    const passMsg = document.getElementById("passMsg");

    const v1 = validate(username, /^.{5,}$/, userMsg, "Username must be at least 5 characters");
    const v2 = validate(password, /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!]).{8,}$/, passMsg, "Password must be 8+ chars with uppercase, lowercase, number, special char");

    if (v1 && v2) output.innerText = "Login Successful";
});
