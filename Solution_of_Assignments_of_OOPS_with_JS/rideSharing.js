class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance < 0) {
            throw "Invalid trip distance";
        }
        return this.distance * 10;
    }
}

const user = new User("Rahul", 4.8);
const driver = new Driver("Amit", 4.9, "Honda City");
const trip = new Trip("Delhi", "Noida", 15);

try {
    const fare = trip.calculateFare();
    console.log("Fare:", fare);
} catch (err) {
    console.log("Error:", err);
}

try {
    const badTrip = new Trip("Delhi", "Noida", -5);
    console.log(badTrip.calculateFare());
} catch (err) {
    console.log("Error:", err);
}
