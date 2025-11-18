let user = { name: "John", email: "john@mail.com", age: 21 };

const form = document.getElementById("userForm");
const output = document.getElementById("output");

document.getElementById("name").value = user.name;
document.getElementById("email").value = user.email;
document.getElementById("age").value = user.age;

function showUser() {
    output.innerText = JSON.stringify(user, null, 2);
}

showUser();

form.addEventListener("submit", function(e) {
    e.preventDefault();

    user.name = document.getElementById("name").value;
    user.email = document.getElementById("email").value;
    user.age = document.getElementById("age").value;

    showUser();
});
