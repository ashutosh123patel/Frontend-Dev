$(document).ready(function () {

    $("#topics").on("click", ".subscribe-btn", function () {
        $(this).closest(".topic").addClass("subscribed");
        $("#success-msg").text("Subscribed successfully!").fadeIn().delay(1000).fadeOut();
    });

    $("#topics").on("click", ".unsubscribe-btn", function () {
        $(this).closest(".topic").removeClass("subscribed");
        $("#success-msg").text("Unsubscribed successfully!").fadeIn().delay(1000).fadeOut();
    });

    $("#add-topic").click(function () {
        let name = $("#new-topic").val().trim();
        if (name === "") return;

        let newTopic = `
            <div class="topic" data-topic="${name}">
                <span>${name}</span>
                <button class="subscribe-btn">Subscribe</button>
                <button class="unsubscribe-btn">Unsubscribe</button>
            </div>
        `;
        $("#topics").append(newTopic);
        $("#new-topic").val("");
        $("#success-msg").text("New topic added!").fadeIn().delay(1000).fadeOut();
    });

    $("#remove-topic").click(function () {
        let name = $("#new-topic").val().trim();
        if (name === "") return;

        let topic = $(`.topic[data-topic='${name}']`);
        topic.off();
        topic.remove();
        $("#success-msg").text("Topic removed!").fadeIn().delay(1000).fadeOut();
        $("#new-topic").val("");
    });

});
