class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return this.name + " is working in " + this.department;
    }
}

class Manager extends Employee {
    work() {
        return this.name + " is managing the " + this.department + " team";
    }
}

const e1 = new Employee("Rahul", "Sales");
const e2 = new Employee("Sneha", "HR");
const m1 = new Manager("Aman", "Engineering");

console.log(e1.work());
console.log(e2.work());
console.log(m1.work());
