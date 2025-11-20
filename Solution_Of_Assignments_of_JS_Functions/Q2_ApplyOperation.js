function applyOperation(numbers, operation) {
    const result = [];
    for (let num of numbers) {
        result.push(operation(num));
    }
    return result;
}

const nums = [1, 2, 3, 4];

function double(x) {
    return x * 2;
}

function square(x) {
    return x * 2;
}

console.log(applyOperation(nums, double));
console.log(applyOperation(nums, square));
