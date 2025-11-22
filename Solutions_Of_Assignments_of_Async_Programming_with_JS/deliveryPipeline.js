// Each step returns a Promise with random delay and random failure.
// This simulates real-world async operations controlled by the event loop.

function takeOrder() {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;
        const fail = Math.random() < 0.2;
        setTimeout(() => {
            fail ? reject("Order failed") : resolve("Step 1: Order taken");
        }, delay);
    });
}

function prepare() {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;
        const fail = Math.random() < 0.2;
        setTimeout(() => {
            fail ? reject("Preparation failed") : resolve("Step 2: Food prepared");
        }, delay);
    });
}

function pack() {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;
        const fail = Math.random() < 0.2;
        setTimeout(() => {
            fail ? reject("Packing failed") : resolve("Step 3: Package ready");
        }, delay);
    });
}

function dispatch() {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;
        const fail = Math.random() < 0.2;
        setTimeout(() => {
            fail ? reject("Dispatch failed") : resolve("Step 4: Out for delivery");
        }, delay);
    });
}

function deliver() {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;
        const fail = Math.random() < 0.2;
        setTimeout(() => {
            fail ? reject("Delivery failed") : resolve("Delivery completed!");
        }, delay);
    });
}

// runPipeline executes each async step in order using await.
// if any Promise rejects, the catch block handles the failure
// because async/await automatically wraps rejections into exceptions.

async function runPipeline() {
    console.log("Start Pipeline");

    try {
        console.log(await takeOrder());   //  here event loop schedules async timer → resumes here when resolved
        console.log(await prepare());     // here next step runs only after previous completes
        console.log(await pack());
        console.log(await dispatch());
        console.log(await deliver());
    } catch (err) {
        // if any rejection from above Promises is caught here
        console.log("Pipeline failed!");
        return;
    }
}

runPipeline();
