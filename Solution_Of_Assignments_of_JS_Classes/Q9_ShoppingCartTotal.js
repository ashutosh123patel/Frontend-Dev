class Cart {
    constructor() {
        this.items = [];
    }

    addItem(name, price, quantity) {
        this.items.push({ name, price, quantity });
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }

    applyCoupon(code) {
        const regex = /^(SAVE|DISC)(\d{2})$/;
        if (!regex.test(code)) return "Invalid coupon";

        const percent = parseInt(code.match(/\d+/)[0]);
        const total = this.getTotal();
        const discount = total * (percent / 100);
        const finalTotal = total - discount;

        return finalTotal;
    }
}

const cart = new Cart();
cart.addItem("Shoes", 1500, 1);
cart.addItem("T-Shirt", 500, 2);
cart.addItem("Watch", 2000, 1);

const total = cart.getTotal();
console.log("Total:", total);

const final = cart.applyCoupon("SAVE20");
console.log("Final after coupon:", final);
