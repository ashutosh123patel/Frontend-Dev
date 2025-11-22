function submitOrder() {
    return new Promise((resolve, reject) => {
        Math.random() < 0.5 ? reject("Failed") : resolve("Success");
    });
}

async function processOrder() {
    for (let i = 1; i <= 3; i++) {
        try {
            const res = await submitOrder();
            console.log("Attempt", i + ":", res);
            return;
        } catch (e) {
            console.log("Attempt", i + ":", "Failed");
        }
    }
    throw "Order could not be processed";
}

async function handleOrder() {
    try {
        await processOrder();
    } catch (err) {
        console.log(err);
    }
}

handleOrder();
