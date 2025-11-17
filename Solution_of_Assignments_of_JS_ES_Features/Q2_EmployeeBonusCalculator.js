"use strict";
const employees=[
    {name:"Amit",salary:"45000",years:"5"},
    {name:"Sara",salary:"38000",years:"2"},
    {name:"Kiran",salary:"52000",years:"7"}
];

for(let i=0;i<employees.length;i++){
    try{
        const e = employees[i];

        if(!e.name || !e.salary || !e.years) throw "Missing data";

        const sal = Number(e.salary);
        const yrs = Number(e.years);

        if(isNaN(sal) || isNaN(yrs)) throw "Invalid number";

        const bonus = yrs>3 ? sal*0.1 : sal*0.05;

        console.log(`${e.name} | Salary: ${sal} | Years: ${yrs} | Bonus: ${bonus}`);
    }
    catch(err){
        console.log("Error:",err);
    }
}
