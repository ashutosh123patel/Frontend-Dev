function Car(model, price) {
    this.model = model;
    this.price = price;
    this.features = { airbags: true, abs: true };
}

Car.prototype.greet = function () {
    console.log(`Welcome! This is a ${this.model}, priced at ₹${this.price}.`);
};

const car1 = new Car("Honda City", 1200000);
car1.greet();
console.log("Original Car:", car1);

const car2 = Object.assign({}, car1);
console.log("Shallow Copy Car:", car2);

car2.features.airbags = false;

console.log("After modifying shallow copy:");
console.log("car1.features:", car1.features);
console.log("car2.features:", car2.features);
