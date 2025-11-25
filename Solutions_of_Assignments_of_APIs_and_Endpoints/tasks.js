$(document).ready(function () {

  function loadTasks(filter) {
    let url = "http://localhost:3003/tasks";

    if (filter === "completed") {
      url += "?completed=true";
    } else if (filter) {
      url += "?priority=" + filter;
    }

    $.ajax({
      url: url,
      method: "GET",
      success: function (data) {
        $("#task-list").empty();
        data.forEach(t => {
          $("#task-list").append(`
            <div class="task">
              <div class="${t.completed ? 'completed' : ''}">
                ${t.title} (${t.priority})
              </div>
              <input type="checkbox" class="chk" data-id="${t.id}" ${t.completed ? "checked" : ""}>
            </div>
          `);
        });
        attachCheckboxEvents();
      }
    });
  }

  function attachCheckboxEvents() {
    $(".chk").on("change", function () {
      let id = $(this).data("id");
      let completed = $(this).is(":checked");

      $.ajax({
        url: "http://localhost:3003/tasks/" + id,
        method: "PATCH",
        contentType: "application/json",
        data: JSON.stringify({ completed: completed }),
        success: function () {
          loadTasks($("#filter").val());
        }
      });
    });
  }

  $("#filter").on("change", function () {
    loadTasks($(this).val());
  });

  loadTasks("");
});
