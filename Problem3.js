// Problem-3.js

function generateConditionalOddSeries(a) {
    let limit = a % 2 === 0 ? a - 1 : a;
    let result = [];
    for (let i = 1; i <= limit; i++) {
        result.push(2 * i - 1);
    }
    return result.join(", ");
}

// Example usage
console.log(generateConditionalOddSeries(1)); // 1
console.log(generateConditionalOddSeries(2)); // 1
console.log(generateConditionalOddSeries(3)); // 1, 3, 5
console.log(generateConditionalOddSeries(4)); // 1, 3, 5
console.log(generateConditionalOddSeries(5)); // 1, 3, 5, 7, 9
console.log(generateConditionalOddSeries(6)); // 1, 3, 5, 7, 9
