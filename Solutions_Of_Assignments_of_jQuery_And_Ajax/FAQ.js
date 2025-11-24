$(document).ready(function () {

    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    $("input").focus(function () {
        $(this).closest(".faq-item").addClass("highlight");
    });

    $("input").blur(function () {
        $(this).closest(".faq-item").removeClass("highlight");
    });

});
