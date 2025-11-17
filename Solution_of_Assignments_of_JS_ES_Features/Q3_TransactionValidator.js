"use strict";

const transactions=[
    {id:1,amount:2000},
    {id:2,amount:-500},
    {id:3},
    null
];

const valid=[];
const invalid=[];

for(let i=0;i<transactions.length;i++){
    try{
        const t = transactions[i];

        if(t===null) throw "Null entry";
        if(!t.id || t.amount===undefined) throw "Missing data";
        if(t.amount<0) throw "Negative amount";

        valid.push(t);
    }
    catch(err){
        invalid.push({index:i,error:err});
    }
}

console.log("Valid:");
for(let i=0;i<valid.length;i++){
    console.log(valid[i]);
}

console.log("Invalid:");
for(let i=0;i<invalid.length;i++){
    console.log(invalid[i]);
}

console.log("Total Valid:",valid.length);
console.log("Total Invalid:",invalid.length);
