class Employee {
    constructor(id, name, department, salary) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.salary = salary;
    }

    getAnnualSalary() {
        return this.salary * 12;
    }

    applyBonus(percent) {
        this.salary += this.salary * (percent / 100);
    }
}

const e1 = new Employee(1, "Ashutosh", "Tech", 30000);
const e2 = new Employee(2, "Rohan", "HR", 25000);
const e3 = new Employee(3, "Simran", "Finance", 40000);
const e4 = new Employee(4, "Anita", "Tech", 35000);
const e5 = new Employee(5, "Kunal", "Support", 20000);

e1.applyBonus(10);
e3.applyBonus(5);

const employees = [e1, e2, e3, e4, e5];

employees.forEach(e => console.log(e.name, e.getAnnualSalary()));

const totalPayout = employees.reduce((sum, emp) => sum + emp.getAnnualSalary(), 0);

console.log("Total Annual Payout:", totalPayout);
