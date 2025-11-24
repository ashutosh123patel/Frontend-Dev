$(document).ready(function () {

    $(".manager").click(function () {
        $(".employee-card").removeClass("highlight-report");
        $(this).closest(".manager-card").find(".direct-reports .employee-card").addClass("highlight-report");
    });

    $(".employee-name, .manager").hover(
        function () {
            $(this).next(".contact").stop(true, true).slideDown();
        },
        function () {
            $(this).next(".contact").stop(true, true).slideUp();
        }
    );

    $(".dept-title").click(function () {
        $(".department").removeClass("dept-highlight");
        let dept = $(this).parent(".department");
        dept.toggleClass("dept-highlight");
    });

    $("#random-siblings").click(function () {
        let employees = $(".employee-card");
        employees.removeClass("random-selected sibling-highlight");
        if (employees.length === 0) return;
        let index = Math.floor(Math.random() * employees.length);
        let selected = employees.eq(index);
        selected.addClass("random-selected");
        selected.siblings(".employee-card").addClass("sibling-highlight");
    });

    $("#toggle-all-teams").click(function () {
        $(".dept-title").each(function () {
            let dept = $(this).parent(".department");
            let members = dept.find(".members");
            members.slideToggle();
        });
    });

});
