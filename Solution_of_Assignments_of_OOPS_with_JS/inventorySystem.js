const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 60000, stock: 5 },
    { id: 2, name: "Headphones", category: "Electronics", price: 3000, stock: 15 },
    { id: 3, name: "Shirt", category: "Clothing", price: 800, stock: 3 },
    { id: 4, name: "Mug", category: "Home", price: 200, stock: 20 },
    { id: 5, name: "Shoes", category: "Clothing", price: 2500, stock: 2 },
    { id: 6, name: "Keyboard", category: "Electronics", price: 1500, stock: 10 }
];

function getLowStockProducts() {
    return products.filter((p) => p.stock < 5);
}

function sortProductsByPrice() {
    return [...products].sort((a, b) => a.price - b.price);
}

function calculateTotalInventoryValue() {
    return products.reduce((total, p) => total + p.price * p.stock, 0);
}

function groupByCategory() {
    return products.reduce((acc, p) => {
        if (!acc[p.category]) acc[p.category] = [];
        acc[p.category].push(p);
        return acc;
    }, {});
}

console.log("Low Stock:", getLowStockProducts());
console.log("Sorted by Price:", sortProductsByPrice());
console.log("Total Inventory Value:", calculateTotalInventoryValue());
console.log("Grouped by Category:", groupByCategory());
