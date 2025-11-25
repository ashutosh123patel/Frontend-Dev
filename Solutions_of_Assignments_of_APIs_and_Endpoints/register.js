document.getElementById("register").addEventListener("click", function () {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let msg = document.getElementById("msg");

  msg.textContent = "";

  if (name === "" || email === "") {
    msg.textContent = "All fields required.";
    msg.style.color = "red";
    return;
  }

  axios.get("http://localhost:3006/users?email=" + email)
    .then(res => {
      if (res.data.length > 0) {
        msg.textContent = "Email already registered.";
        msg.style.color = "red";
      } else {
        axios.post("http://localhost:3006/users", { name, email })
          .then(() => {
            msg.textContent = "Registered successfully.";
            msg.style.color = "green";
          });
      }
    });
});
