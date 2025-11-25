document.addEventListener("DOMContentLoaded", function () {

  let usersBox = document.getElementById("users");
  let ordersBox = document.getElementById("orders");
  let productsBox = document.getElementById("products");
  let warn = document.getElementById("warning");

  let usersFetch = fetch("http://localhost:3004/users").then(r => r.json());
  let ordersFetch = fetch("http://localhost:3004/orders").then(r => r.json());
  let productsFetch = fetch("http://localhost:3004/products").then(r => r.json());

  Promise.all([usersFetch, ordersFetch, productsFetch])
    .then(data => {
      usersBox.innerHTML = "Total Users: " + data[0].length;
      ordersBox.innerHTML = "Total Orders: " + data[1].length;
      productsBox.innerHTML = "Total Products: " + data[2].length;
    })
    .catch(() => {
      usersBox.innerHTML = "Total Users: -";
      ordersBox.innerHTML = "Total Orders: -";
      productsBox.innerHTML = "Total Products: -";
      warn.textContent = "Some data could not be loaded.";
      warn.style.display = "block";
    });

});
