function serverA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.2 ? reject("Server A failed") : resolve("Server A response");
        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.2 ? reject("Server B failed") : resolve("Server B response");
        }, 3000);
    });
}

Promise.all([serverA(), serverB()])
    .then(() => {
        console.log("Deployment completed for all servers");
    })
    .catch((err) => {
        console.log("Error:", err);
    });

Promise.race([serverA(), serverB()])
    .then((msg) => {
        console.log("Fastest response:", msg);
    })
    .catch((err) => {
        console.log("Error:", err);
    });
