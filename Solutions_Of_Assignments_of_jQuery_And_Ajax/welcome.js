$(document).ready(function () {
    let hour = new Date().getHours();
    let greetingText = "";

    if (hour < 12) {
        greetingText = "Good Morning!";
    } else if (hour < 18) {
        greetingText = "Good Afternoon!";
    } else {
        greetingText = "Good Evening!";
    }

    $("#greeting").text(greetingText);

    $("#change-greet-btn").click(function () {
        $("#greeting").text("Believe in yourself! You can achieve anything.");
    });

    $("#toggle-msg-btn").click(function () {
        $("#welcome-msg").slideToggle();
    });

    $("#greeting").click(function () {
        alert("You clicked the greeting!");
    });

});
