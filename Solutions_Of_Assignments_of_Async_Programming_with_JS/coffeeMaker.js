function boilWater() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.2 ? reject("Failed to boil water") : resolve("Water boiled");
        }, 1000 + Math.random() * 1000);
    });
}

function brewCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.2 ? reject("Failed to brew coffee") : resolve("Coffee brewed");
        }, 1000 + Math.random() * 1000);
    });
}

function pourCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.2 ? reject("Failed to pour coffee") : resolve("Coffee poured into cup");
        }, 1000 + Math.random() * 1000);
    });
}

boilWater()
    .then(msg => {
        console.log(msg);
        return brewCoffee();
    })
    .then(msg => {
        console.log(msg);
        return pourCoffee();
    })
    .then(msg => {
        console.log(msg);
        console.log("Coffee ready for the team!");
    })
    .catch(err => {
        console.log("Error:", err);
    });
