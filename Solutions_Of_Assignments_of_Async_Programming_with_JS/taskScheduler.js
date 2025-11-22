console.log("Start");

setTimeout(() => {
    console.log("Macrotask: setTimeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Microtask: Promise.then");
});

console.log("End");

/* Why microtasks run before macrotasks because 
In JavaScript’s event loop:
All synchronous code runs first → so "Start" and "End" execute immediately.
After the synchronous phase ends, the event loop checks the Microtask Queue first
This includes Promise .then(), catch(), finally(), queueMicrotask(), MutationObserver.
Only when the Microtask Queue becomes empty, the event loop moves to the Macrotask Queue
This includes setTimeout, setInterval, I/O, DOM events.
So the actual output order becomes:

Start
End
Microtask: Promise.then
Macrotask: setTimeout
Microtasks run before macrotasks because the JavaScript event loop guarantees that microtasks are fully drained after every synchronous execution phase. */