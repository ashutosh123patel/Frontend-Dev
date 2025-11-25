document.addEventListener("DOMContentLoaded", function () {

  let body = document.getElementById("employee-body");
  let error = document.getElementById("error");

  function loadEmployees() {
    let req = new XMLHttpRequest();
    req.open("GET", "http://localhost:3002/employees");
    req.onload = function () {
      let data = JSON.parse(req.responseText);
      body.innerHTML = "";
      data.forEach(e => {
        body.innerHTML += `
          <tr data-id="${e.id}">
            <td>${e.name}</td>
            <td class="status ${e.status}">${e.status}</td>
            <td><button class="toggle">${e.status === "active" ? "Deactivate" : "Activate"}</button></td>
          </tr>`;
      });
      attachEvents();
    };
    req.send();
  }

  function attachEvents() {
    document.querySelectorAll(".toggle").forEach(btn => {
      btn.onclick = function () {
        let row = btn.closest("tr");
        let id = row.getAttribute("data-id");
        let statusCell = row.querySelector(".status");
        let oldStatus = statusCell.textContent;
        let newStatus = oldStatus === "active" ? "inactive" : "active";

        statusCell.textContent = newStatus;
        statusCell.className = "status " + newStatus;
        btn.textContent = newStatus === "active" ? "Deactivate" : "Activate";

        let patchReq = new XMLHttpRequest();
        patchReq.open("PATCH", "http://localhost:3002/employees/" + id);
        patchReq.setRequestHeader("Content-Type", "application/json");
        patchReq.onload = function () {
          if (patchReq.status !== 200) {
            statusCell.textContent = oldStatus;
            statusCell.className = "status " + oldStatus;
            btn.textContent = oldStatus === "active" ? "Deactivate" : "Activate";
            error.textContent = "Error: Update failed";
            error.style.display = "block";
            setTimeout(() => error.style.display = "none", 2000);
          }
        };
        patchReq.send(JSON.stringify({ status: newStatus }));
      };
    });
  }

  loadEmployees();
});
