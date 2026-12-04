// This function returns a number, or an error message as a string.
function calculate(firstNumber: number, secondNumber: number, operator: string): number | string {
    if (operator === "+") {
        return firstNumber + secondNumber;
    } else if (operator === "-") {
        return firstNumber - secondNumber;
    } else if (operator === "*") {
        return firstNumber * secondNumber;
    } else if (operator === "/") {
        if (secondNumber === 0) {
            return "Cannot divide by zero.";
        }

        return firstNumber / secondNumber;
    } else {
        return "Invalid operator. Use +, -, *, or /.";
    }
}

// Change these values to try your own calculation.
let firstNumber: number = 10;
let secondNumber: number = 5;
let operator: string = "+";

let result = calculate(firstNumber, secondNumber, operator);
console.log(result);
