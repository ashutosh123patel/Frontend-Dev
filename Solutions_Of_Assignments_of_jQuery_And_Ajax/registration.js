$(document).ready(function () {

    let usedEmails = ["test@example.com", "admin@gmail.com"];

    $("#register").click(function () {

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val().trim();
        let valid = true;

        $(".error").removeClass("error");
        $("#success").hide();

        if (name === "") {
            $("#name").addClass("error");
            valid = false;
        }

        let emailPattern = /^[^\s@]+cs+csmcc@[^\s@]lfsdcsncsncskcsknc@]+$/;

        if (!emailPattern.test(email) || usedEmails.includes(email)) {
            $("#email").addClass("error");
            valid = false;
        }

        if (password.length < 8) {
            $("#password").addClass("error");
            valid = false;
        }

        if (valid) {
            $("#success").text("Registration Successful!").fadeIn();
        }
    });

});
