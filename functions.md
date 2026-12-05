# Functions

[Back to notes index](notes.md)

## Functions

A function is a reusable block of code that performs a task. In TypeScript, we can describe the types of its inputs and its return value. The function works like a JavaScript function, but TypeScript checks that we use the expected types.

```ts
function multiply(a: number, b: number): number {
    return a * b;
}

console.log(multiply(5, 5)); // 25
// multiply(5, "5"); // Error: the second input must be a number
```

`a: number` and `b: number` describe the inputs. The `: number` after the closing parenthesis describes the return value. TypeScript can also infer the return type from the function's code if we leave it out.

## Function types

A function type describes what inputs a function accepts and what it returns. It does not contain the function's working code. We can use it to check functions stored in variables or passed as inputs.

```ts
type Calculation = (a: number, b: number) => number;

let operation: Calculation = multiply;
console.log(operation(5, 5)); // 25
```

Here, `Calculation` means a function that accepts two numbers and returns a number. The example uses `multiply` from the previous section. `multiply` refers to the function; `multiply(5, 5)` calls it and produces its result.

```text
variableName: (input types) => returnType
```

In a function type, `=> number` describes the return type. It is not the body of an arrow function.

## Callback functions

A callback is a function passed into another function, so that the receiving function can call it. A callback can run immediately or later, depending on the code. Passing it does not automatically mean it runs in the background.

```ts
function sayHello(): void {
    console.log("Hello!");
}

function runTask(callback: () => void): void {
    callback();
}

runTask(sayHello); // "Hello!"
```

`callback: () => void` means the input must be a function that takes no arguments and returns no useful value. `runTask(sayHello)` passes the function, and `callback()` inside `runTask` calls it.

Pass `sayHello`, not `sayHello()`: the parentheses would call it first and pass its result instead. The parameter name `callback` is just a name; we can choose another suitable name.

A callback that accepts two numbers and returns a number can be typed like this:

```ts
function calculate(callback: (a: number, b: number) => number): number {
    return callback(5, 3);
}

console.log(calculate(multiply)); // 15
```

## Function overloading

Function overloading gives one function multiple allowed ways to be called. Each overload describes a set of inputs and its matching return type. We then write one implementation that handles the allowed cases.

```ts
function double(value: number): number;
function double(value: string): string;

function double(value: number | string): number | string {
    if (typeof value === "number") {
        return value * 2;
    }

    return value + value;
}

let result = double(5);  // 10, type: number
let text = double("5"); // "55", type: string
// double(true); // Error: no overload accepts a boolean
```

The first two lines are overload signatures: they describe the allowed calls but have no body. The last declaration contains the actual code. These are not three separate working functions.

Overloads help TypeScript connect a particular input type with its return type. In this example, a number input gives a number result, while a string input gives a string result.
