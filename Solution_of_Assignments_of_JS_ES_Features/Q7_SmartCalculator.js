"use strict";
const operations = ["add","divide","power","root","subtract"];
const num1 = 25, num2 = 0;
function calc(op,a,b){
    switch(op){
        case "add":
            return a + b;
        case "subtract":
            return a - b;
        case "divide":
            if(b === 0) throw "DivideByZeroError";
            return a / b;
        case "power":
            return a ** b;
        case "root":
            if(a < 0) throw "NegativeRootError";
            return Math.sqrt(a);
        default:
            throw "InvalidOperationError";
    }
}
for(let i=0;i<operations.length;i++){
    const op = operations[i];
    try{
        const result = calc(op,num1,num2);
        console.log(op,":",result);
    }
    catch(err){
        console.log(op,": Error ->",err);
    }
}
