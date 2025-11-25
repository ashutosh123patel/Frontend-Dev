$(document).ready(function () {

  $("#search").on("keyup", function () {
    let value = $(this).val().trim();

    $("#loading").show();

    $.ajax({
      url: "http://localhost:3001/products?q=" + value,
      method: "GET",
      success: function (data) {
        $("#loading").hide();
        $("#results").empty();

        if (data.length === 0) {
          $("#results").html("<p>No products found</p>");
          return;
        }

        data.forEach(function (p) {
          $("#results").append(`
            <div class="product">
              <img src="${p.image}" width="100">
              <div>
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
              </div>
            </div>
          `);
        });
      }
    });
  });

});
