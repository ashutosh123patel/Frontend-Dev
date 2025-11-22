const menu = {
    burger: 120,
    pizza: 250,
    momo: 100,
    fries: 80,
    coke: 40
};
function calculateBill(orderItems) {
    const prices = orderItems.map((item) => {
        if (!menu[item]) {
            throw "Invalid item: " + item;
        }
        return menu[item];
    });
    return prices.reduce((a, b) => a + b, 0);
}

try {
    const total = calculateBill(["burger", "pizza", "coke"]);
    console.log("Total Bill:", total);
} catch (err) {
    console.log("Error:", err);
}

try {
    const total2 = calculateBill(["burger", "pasta"]);
    console.log("Total Bill:", total2);
} catch (err) {
    console.log("Error:", err);
}
