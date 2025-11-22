// Predicted Output:
// Script start
// Script end
// Promise callback
// Timeout callback

console.log("Script start");

setTimeout(() => console.log("Timeout callback"), 0);

Promise.resolve().then(() => console.log("Promise callback"));

console.log("Script end");



/*Explanation why does  Promise (microtask) runs before setTimeout (macrotask):

JavaScript first runs all synchronous code.

After that, the event loop processes the Microtask Queue (promises).

Only when the microtask queue is empty does it run the Macrotask Queue (setTimeout).

So Promise callback executes before setTimeout even if timeout is 0*/