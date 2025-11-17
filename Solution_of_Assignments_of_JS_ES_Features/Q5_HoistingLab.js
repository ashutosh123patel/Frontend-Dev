/*Memory state during hoisting

var score → hoisted as undefined

function announce() → hoisted fully

let status → hoisted but in temporal dead zone (not usable until line reached)

function startGame() → hoisted fully

Calling startGame() before status is assigned → gives ReferenceError */


//And the fixed code is written  below 
"use strict";

console.log(undefined);
announce();
var score = 50;

function announce(){
    console.log("Game started");
}

let status = "ready";
startGame();

function startGame(){
    console.log(status);
}


// And here Arrow-Function Rewrite (shows hoisting difference)
"use strict";

var score = 50;
const announce = () => console.log("Game started");
//let status = "ready";
const startGame = () => console.log(status);

console.log(score);
announce();
startGame();
