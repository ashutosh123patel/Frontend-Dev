class Product {
    constructor(id, name, price, category) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
    }

    applyDiscount(percent) {
        this.price = this.price - (this.price * percent / 100);
    }

    getDetails() {
        return `${this.id} - ${this.name} - ₹${this.price} - ${this.category}`;
    }
}

const p1 = new Product(1, "Laptop", 45000, "Electronics");
const p2 = new Product(2, "Shoes", 1200, "Fashion");
const p3 = new Product(3, "Mouse", 700, "Electronics");
const p4 = new Product(4, "Smartphone", 15000, "Mobiles");

p1.applyDiscount(10);
p4.applyDiscount(10);

const products = [p1, p2, p3, p4];

const expensiveProducts = products.filter(p => p.price > 1000);

console.log(expensiveProducts.map(p => p.getDetails()));