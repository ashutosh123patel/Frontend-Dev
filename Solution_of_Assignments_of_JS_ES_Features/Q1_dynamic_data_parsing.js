"use strict";
const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];
const validNumbers = [];
const invalidNumbers = [];

function isValidNumber(value) {
    const num = Number(value);
    return !isNaN(num) && value !== " " && value !== "NaN" && value !== "100px";
}

for (let i = 0; i < apiData.length; i++) {
    const value = apiData[i];
    const asNumber = Number(value);
    const asBoolean = Boolean(value);
    const asString = String(value);

    console.log("Value:", value);
    console.log("Number:", asNumber);
    console.log("Boolean:", asBoolean);
    console.log(" String:", asString);

    if (isValidNumber(value)) {
        validNumbers.push(asNumber);
    } else {
        invalidNumbers.push(value);
    }
}

console.log("REPORT");

console.log("Valid Numeric Data:");
for (let i = 0; i < validNumbers.length; i++) {
    console.log(` Index ${i}: ${validNumbers[i]}`);
}

console.log("Invalid Numeric Entries:");
for (let i = 0; i < invalidNumbers.length; i++) {
    console.log(` Index ${i}: "${invalidNumbers[i]}"`);
}

console.log("Summary:");
console.log(" Total Valid Numbers:", validNumbers.length);
console.log(" Total Invalid Entries:", invalidNumbers.length);

console.log("");
