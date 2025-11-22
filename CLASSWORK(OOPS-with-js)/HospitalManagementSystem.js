class Patient {
    constructor(name, age, disease) {
        this.name = name;
        this.age = age;
        this.disease = disease;
    }

    getInfo() {
        return `${this.name} ${this.age} ${this.disease}`;
    }
}

class InPatient extends Patient {
    constructor(name, age, disease, room, daysAdmitted) {
        super(name, age, disease);
        this.room = room;
        this.daysAdmitted = daysAdmitted;
    }

    getInPatientInfo() {
        return `${this.getInfo()} ${this.room} ${this.daysAdmitted}`;
    }
}

class AddPatient {
    constructor() {
        this.patients = [];
    }

    add(p) {
        this.patients.push(p);
    }

    list() {
        return this.patients;
    }
}

class Payable {
    constructor(roomCharge, doctorFee, medicineCost) {
        this.roomCharge = roomCharge;
        this.doctorFee = doctorFee;
        this.medicineCost = medicineCost;
    }

    total() {
        return this.roomCharge + this.doctorFee + this.medicineCost;
    }
}

class BillPayment extends Payable {
    constructor(roomCharge, doctorFee, medicineCost, patientName) {
        super(roomCharge, doctorFee, medicineCost);
        this.patientName = patientName;
    }

    printBill() {
        return {
            patient: this.patientName,
            total: this.total()
        };
    }
}

class Main {
    start() {
        const add = new AddPatient();
        const p1 = new InPatient("Ashutosh Patel", 21, "Cough", "Room-12", 3);
        add.add(p1);

        const bill = new BillPayment(1500 * p1.daysAdmitted, 800, 500, p1.name);

        console.log(add.list());
        console.log(bill.printBill());
    }
}

const app = new Main();
app.start();
