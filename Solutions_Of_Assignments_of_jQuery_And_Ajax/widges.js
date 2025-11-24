var jq1 = jQuery.noConflict(true);
var jq2 = jQuery.noConflict(true);

jq1(document).ready(function () {

    let slides = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];
    let index = 0;

    setInterval(function () {
        index = (index + 1) % slides.length;
        jq1("#carousel").text(slides[index]);
    }, 2000);

    jq1(".widget").click(function () {
        jq1(".widget").removeClass("active-widget");
        jq1(this).addClass("active-widget");
    });

});

jq2(document).ready(function () {

    jq2("#open-modal").click(function () {
        jq2("#overlay").fadeIn();
        jq2("#modal").fadeIn();
    });

    jq2("#close-modal").click(function () {
        jq2("#overlay").fadeOut();
        jq2("#modal").fadeOut();
    });

    jq2(".widget").hover(
        function (e) {
            let t = jq2("<div class='tooltip'>Tooltip</div>");
            jq2(this).append(t);
            t.fadeIn();
        },
        function () {
            jq2(this).find(".tooltip").remove();
        }
    );

});
