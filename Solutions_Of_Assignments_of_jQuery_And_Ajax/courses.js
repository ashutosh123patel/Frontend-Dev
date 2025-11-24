$(document).ready(function () {

    $("#search").keyup(function () {
        let text = $(this).val().toLowerCase();
        let matchCount = 0;

        $(".course").each(function () {
            let courseText = $(this).text().toLowerCase();

            if (courseText.includes(text) && text !== "") {
                $(this).show();
                $(this).css("background", "#e7ffe7");
                matchCount++;
            } else if (text === "") {
                $(this).show();
                $(this).css("background", "white");
            } else {
                $(this).hide();
            }
        });

        if (text === "") {
            $("#count").text("");
        } else {
            $("#count").text("Matched Courses: " + matchCount);
        }
    });

});
