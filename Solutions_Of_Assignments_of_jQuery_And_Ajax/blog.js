$(document).ready(function () {

    $("#add-post").click(function () {
        let newPost = `
            <article class="post">
                <h2>New Blog Post</h2>
                <p>This is a newly added post.</p>
            </article>
        `;
        $("#post-list").append(newPost);
    });

    $("#prepend-featured").click(function () {
        let featured = `
            <article class="post">
                <h2>🔥 Featured Post</h2>
                <p>This is a featured article added to the top.</p>
            </article>
        `;
        $("#post-list").prepend(featured);
    });

    $("#remove-last").click(function () {
        $("#post-list .post").last().remove();
    });

    $("#post-list").on("mouseenter", ".post", function () {
        $(this).before(`<span class="tag">Tag</span>`);
        $(this).after(`<span class="tag">Tag</span>`);
    });

    $("#post-list").on("mouseleave", ".post", function () {
        $(this).prev(".tag").remove();
        $(this).next(".tag").remove();
    });

    $("#keywords").keyup(function () {
        let key = $(this).val().toLowerCase();
        $(".post").each(function () {
            let text = $(this).text().toLowerCase();
            if (key !== "" && text.includes(key)) {
                $(this).addClass("highlight");
            } else {
                $(this).removeClass("highlight");
            }
        });
    });

});
