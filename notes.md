# TypeScript Notes

## TypeScript

TypeScript is JavaScript with type checking. It helps catch mistakes before running code.

## tsc

`tsc` checks TypeScript and converts it into JavaScript.

```bash
npx tsc
node dist/hello.js
```

The first command compiles the project. The second runs the generated file.

## tsconfig.json

This file stores compiler settings, such as which files to compile and where to save the output.

- `npx tsc --init`: creates the settings file once.
- `npx tsc`: compiles using those settings.
- `npx tsc hello.ts`: compiles that file without using `tsconfig.json`.

## src and dist

- `src`: the TypeScript files you write.
- `dist`: the files the compiler generates.

```text
src/hello.ts -> dist/hello.js
```

`rootDir` sets the source folder. `outDir` sets the output folder. `include` selects files to compile.
The compiler creates `dist` when generating output, but does not run the code.

## Watch mode

Watch mode automatically recompiles when you save changes. It does not run the program.

```bash
npx tsc --watch
```

Press `Ctrl + C` to stop. Use `npx tsc --noEmit` to check types without generating files.

## Primitive values

Assigning a primitive copies its value. Changing one variable does not change the other.

Types: `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`.

```ts
let a = 10;
let b = a;
b = 20; // a is still 10
```

## References

Assigning an object or array copies its reference. Both variables share the same object or array.

```ts
let first = { name: "Kajim" };
let second = first;
second.name = "Ali"; // first.name is also "Ali"
```

## Arrays

An array holds a list of values. `number[]` means an array of numbers.

```ts
let scores: number[] = [80, 90];
let names: string[] = ["Kajim", "Sufyan"];
```

## Objects

An object groups named values. Its type describes the type of each property.

```ts
let user: { name: string; age: number } = {
    name: "Kajim",
    age: 22
};
```

## Type inference

TypeScript figures out the type from the value you give.

```ts
let age = 22; // TypeScript infers number
```

## Type annotations

You write the type yourself after a colon.

```ts
let age: number = 22;
```

## Union types

A union allows more than one type. The `|` symbol means "or".

```ts
let age: number | null = null;
let items: (string | number)[] = ["Book", 5];
```

## any

`any` skips normal type checking for a value. Wrong operations may pass the check but fail when run.

```ts
let value: any = 22;
value.toUpperCase(); // Fails when run
```

## unknown

`unknown` can hold any value. Check its type before using features such as string methods.

```ts
let value: unknown = "hello";
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

## void

`void` means a function returns no useful value. Printing a string is not the same as returning one.

## null

`null` means we deliberately set a value to "no value".

```ts
let userName: string | null = null;
```

## undefined

`undefined` usually means a value has not been set or was not found.

```ts
let name: string | undefined;
console.log(name); // undefined
```

## never

A function returning `never` does not finish normally, such as one that always throws an error or loops forever.

## Tuples

A tuple is an array type with a set number of values and a specific type at each position.

```ts
let person: [string, number] = ["Kajim", 22];
```

For multiple pairs, use an array of tuples:

```ts
let persons: [string, number][] = [
    ["Kajim", 22],
    ["Sufyan", 19]
];
```

## Enums

An enum gives names to related values. It acts as a type and also creates an object when compiled.

```ts
enum OrderStatus {
    Pending = "pending",
    Shipped = "shipped"
}
console.log(OrderStatus.Pending); // "pending"
```

Without assigned values, numbering starts at `0`:

```ts
enum Direction { Up, Down, Left, Right }
console.log(Direction.Up); // 0
```

## Interfaces

An interface describes the properties and types an object should have. It does not create the object.

```ts
interface User {
    name: string;
    age: number;
}

let user: User = { name: "Kajim", age: 22 };
```

Both properties are required here. The same interface can be used for many objects.

## Extending interfaces

`extends` creates an interface using another interface's properties, with extra properties added.

```ts
interface Admin extends User {
    role: string;
}

let admin: Admin = { name: "Kajim", age: 22, role: "manager" };
```

`Admin` requires `name`, `age`, and `role`. The original `User` interface stays unchanged.

## Type aliases

A type alias gives a name to a type so we can reuse it. Use the `type` keyword.

```ts
type ID = string | number;

let userId: ID = 101;
let productId: ID = "BOOK-5";
```

Type aliases can also describe objects and tuples.

```ts
type Product = { name: string; price: number };
```

## Classes

A class is a blueprint for creating objects. Its properties describe the data each object starts with.

```ts
class Device {
    name = "iPhone";
    price = 99999;
    category = "Electronics";
}
```

TypeScript infers the property types from their values. Class names usually start with a capital letter.

## new and object references

`new Device()` creates a separate object and returns its reference. Assigning an existing object copies its reference instead.

```ts
let d1 = new Device();
let d2 = new Device();
let d3 = d1;

d1.name = "Samsung";

console.log(d1.name); // "Samsung"
console.log(d2.name); // "iPhone"
console.log(d3.name); // "Samsung"
```

```text
d1 ----+
       +----> Object 1: name = "Samsung"
d3 ----+

d2 ---------> Object 2: name = "iPhone"
```

`d1` and `d3` share one object. `d2` has a separate object. Changing `d1.name` does not change the class's starting value.

## Constructors

A constructor runs automatically when `new` creates an object. It sets up the object's starting values.

```ts
class Device {
    name: string;
    price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}

let d1 = new Device("iPhone", 59000);
```

`this` refers to the current object. In `this.name = name`, the left side is the object's property and the right side is the input.

## Constructor parameter properties

Adding `public` before a constructor parameter automatically creates a property and stores the input in it.

```ts
class Device {
    constructor(public name: string, public price: number) {}
}

let d1 = new Device("iPhone", 59000);
console.log(d1.name); // "iPhone"
```

No manual `this.name = name` or `this.price = price` is needed here. `public` allows access from outside the class.
Plain constructor parameters without a property modifier do not automatically create properties.

## public, private, and protected

These access modifiers control where a class property or method can be used in TypeScript.

| Modifier | Where it can be accessed |
| --- | --- |
| `public` | Inside and outside the class. This is the default. |
| `private` | Only inside the class that declares it. |
| `protected` | Inside the class and its child classes. |

```ts
class Person {
    public name: string = "Kajim";
    private secret: string = "My secret";
    protected age: number = 22;
}

class Student extends Person {
    showAge() {
        console.log(this.age); // Allowed: child class
        // console.log(this.secret); // Error: private
    }
}

let person = new Person();
console.log(person.name); // Allowed: public
// console.log(person.secret); // Error: private
// console.log(person.age); // Error: protected
```

`extends` makes `Student` a child class of `Person`. These modifiers are TypeScript checks; `private` does not encrypt or protect data at runtime.
