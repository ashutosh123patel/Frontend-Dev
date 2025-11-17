"use strict";

const rawData = [
'{"user":"Alex","age":25}',
'{"id":2}',
'{invalid}',
'{"user":"Mina","age":"22"}'
];

const clean = [];
const errors = [];

for(let i=0;i<rawData.length;i++){
    const lineNo = i+1;
    console.log("Processing line",lineNo);
    const raw = rawData[i];
    try{
        const obj = JSON.parse(raw);
        if(!obj.user || obj.age === undefined) throw "Missing user or age";
        const ageNum = Number(obj.age);
        if(isNaN(ageNum)) throw "Age is not a number";
        obj.age = ageNum;
        clean.push(obj);
        console.log(" Line",lineNo,"parsed OK ->",obj);
    }
    catch(err){
        errors.push({line:lineNo,error:String(err),raw});
        console.log(" Line",lineNo,"Error ->",String(err));
    }
}

console.log("");
console.log("CLEAN ENTRIES:");
for(let i=0;i<clean.length;i++) console.log(i+1,clean[i]);

console.log("");
console.log("ERRORS:");
for(let i=0;i<errors.length;i++) console.log(i+1,errors[i]);

const minors = clean.filter(u=>u.age < 18);

console.log("");
console.log("SUMMARY:");
console.log(" Total raw lines:",rawData.length);
console.log(" Valid entries:",clean.length);
console.log(" Errors:",errors.length);
console.log(" Minors (under 18):",minors.length);
for(let i=0;i<minors.length;i++) console.log("  ",minors[i]);
