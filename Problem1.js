// Problem-1.js

class Calculator {
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }

    calculate(operation) {
        switch (operation) {
            case "add":
                return this.a + this.b;
            case "subtract":
                return this.a - this.b;
            case "multiply":
                return this.a * this.b;
            case "divide":
                return this.b !== 0 ? this.a / this.b : "Error: Division by zero";
            default:
                return "Invalid operation";
        }
    }
}

// Example usage
const calc = new Calculator(10, 5);
console.log("Add:", calc.calculate("add"));         // 15
console.log("Subtract:", calc.calculate("subtract")); // 5
console.log("Multiply:", calc.calculate("multiply")); // 50
console.log("Divide:", calc.calculate("divide"));     // 2
