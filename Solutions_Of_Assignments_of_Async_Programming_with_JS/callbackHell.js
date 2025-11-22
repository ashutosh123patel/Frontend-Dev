function design(cb) {
    setTimeout(() => cb("Design completed"), 1000);
}

function build(cb) {
    setTimeout(() => cb("Build completed"), 1000);
}

function test(cb) {
    setTimeout(() => cb("Testing completed"), 1000);
}

function deploy(cb) {
    setTimeout(() => cb("Deployment completed"), 1000);
}

function celebrate(cb) {
    setTimeout(() => cb("Celebration started!"), 1000);
}

design((msg1) => {
    console.log(msg1);
    build((msg2) => {
        console.log(msg2);
        test((msg3) => {
            console.log(msg3);
            deploy((msg4) => {
                console.log(msg4);
                celebrate((msg5) => {
                    console.log(msg5);
                });
            });
        });
    });
});


//This is re-written code  using async/await for cleaner flow.

function designStage() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Design completed"), 1000);
    });
}

function buildStage() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Build completed"), 1000);
    });
}

function testStage() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Testing completed"), 1000);
    });
}

function deployStage() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Deployment completed"), 1000);
    });
}

function celebrateStage() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Celebration started!"), 1000);
    });
}

async function runPipeline() {
    console.log(await designStage());
    console.log(await buildStage());
    console.log(await testStage());
    console.log(await deployStage());
    console.log(await celebrateStage());
}

runPipeline();


/* Why async/await improves readability , it is because 

In nested callbacks, each step is inside another callback, resulting in deep rightward indentation known as callback hell.

Logic becomes hard to follow because the flow jumps inside multiple nested functions.

Async/await makes asynchronous code look like simple top-to-bottom synchronous code.

Every await clearly represents the next step of the pipeline.

Easier to read, write, debug, and maintain.
*/