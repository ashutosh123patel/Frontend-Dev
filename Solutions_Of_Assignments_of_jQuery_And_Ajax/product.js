$(document).ready(function () {

    $("[data-discount='yes']").addClass("discount");

    $(".product").click(function () {
        if ($(this).attr("data-stock") === "out") {
            alert("This product is out of stock!");
        } else {
            $(".product").removeClass("highlight");
            $(this).addClass("highlight");
        }
    });

    $(".product").hover(
        function () {
            $(this).find(".details").slideDown();
        },
        function () {
            $(this).find(".details").slideUp();
        }
    );

    $(".favorite").click(function (e) {
        e.stopPropagation();
        $(this).toggleClass("selected");
    });

});
