class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        return this.marks.reduce((a, b) => a + b, 0) / this.marks.length;
    }

    getGrade() {
        const avg = this.calculateAverage();
        if (avg >= 90) return "A";
        if (avg >= 75) return "B";
        if (avg >= 60) return "C";
        return "F";
    }
}
const s1 = new Student("Rahul", [95, 88, 92, 90]);
const s2 = new Student("Sneha", [76, 81, 70, 78]);
const s3 = new Student("Aman", [50, 55, 60, 58]);

console.log(s1.name, "-", s1.getGrade());
console.log(s2.name, "-", s2.getGrade());
console.log(s3.name, "-", s3.getGrade());
