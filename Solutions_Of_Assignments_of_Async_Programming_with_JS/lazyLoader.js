function loadProfile() {
    return new Promise((resolve, reject) => {
        const fail = Math.random() < 0.3;
        setTimeout(() => {
            fail ? reject("Profile Failed") : resolve("Profile Loaded");
        }, 2000);
    });
}

function loadPosts() {
    return new Promise((resolve, reject) => {
        const fail = Math.random() < 0.3;
        setTimeout(() => {
            fail ? reject("Posts Failed") : resolve("Posts Loaded");
        }, 1500);
    });
}

function loadMessages() {
    return new Promise((resolve, reject) => {
        const fail = Math.random() < 0.3;
        setTimeout(() => {
            fail ? reject("Messages Failed") : resolve("Messages Loaded");
        }, 1000);
    });
}

async function loadDashboard() {
    const start = Date.now();

    const result = await Promise.allSettled([
        loadProfile(),
        loadPosts(),
        loadMessages()
    ]);

    result.forEach((item) => {
        if (item.status === "fulfilled") {
            console.log("Success:", item.value);
        } else {
            console.log("Failed:", item.reason);
        }
    });

    const end = Date.now();
    console.log("Total time:", (end - start) + "ms");
}

loadDashboard();
