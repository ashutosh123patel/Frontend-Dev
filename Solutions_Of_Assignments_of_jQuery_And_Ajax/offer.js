$(document).ready(function () {

    $(".banner").first().show();

    $("#hide").click(function () {
        $(".banner").hide();
    });

    $("#show").click(function () {
        $(".banner").show();
    });

    $("#slide").click(function () {
        $(".banner").slideToggle();
    });

    $("#fade").click(function () {
        $(".banner").fadeToggle();
    });

    let index = 0;
    setInterval(function () {
        let banners = $(".banner");
        banners.eq(index).fadeOut(500);
        index = (index + 1) % banners.length;
        banners.eq(index).fadeIn(500);
    }, 5000);

});
