"use strict";
const limit = Number(process.argv[2]) || 5;

function generatePyramidLet(n){
    console.log("Pyramid with let, limit:", n);
    for (let i = 1; i <= n; i++){
        let row = "";
        for (let j = 1; j <= i; j++){
            row += "* ";
        }
        console.log(row.trim());
    }
}

function generatePyramidVar(n){
    console.log("Pyramid with var, limit:", n);
    for (var i = 1; i <= n; i++){
        var row = "";
        for (var j = 1; j <= i; j++){
            row += "* ";
        }
        console.log(row.trim());
    }
}

function generatePyramidVarDebug(n){
    console.log("Pyramid var debug (showing loop variable reuse), limit:", n);
    for (var i = 1; i <= n; i++){
        var row = "";
        console.log("outer i start ->", i);
        for (var j = 1; j <= i; j++){
            row += "* ";
            console.log("  inner j ->", j, " row so far ->", row.trim());
        }
        console.log("completed row for i =", i, "->", row.trim());
    }
}

generatePyramidLet(limit);
console.log("");
generatePyramidVar(limit);
console.log("");
generatePyramidVarDebug(Math.min(limit,4));
