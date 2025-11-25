document.getElementById("day").addEventListener("change", function () {
  let d = this.value;
  let list = document.getElementById("list");
  let msg = document.getElementById("msg");

  list.innerHTML = "";
  msg.textContent = "";

  if (d === "") return;

  fetch("http://localhost:3005/timetable?day=" + d)
    .then(r => r.json())
    .then(data => {
      if (data.length === 0) {
        msg.textContent = "No classes today.";
        return;
      }

      data.forEach(c => {
        list.innerHTML += `
          <div class="class-box">
            <h3>${c.subject}</h3>
            <p>Faculty: ${c.faculty}</p>
            <p>Time: ${c.time}</p>
          </div>
        `;
      });
    });
});
