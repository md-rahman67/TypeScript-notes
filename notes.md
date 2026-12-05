# TypeScript Notes

## TypeScript

TypeScript is JavaScript with a system for checking types. A type tells us what kind of value something is, such as a string, number, or boolean. TypeScript helps catch mistakes while we write code, before we run it.

For example, if a variable should hold a number, TypeScript warns us when we assign a string to it. Our JavaScript knowledge still applies, and TypeScript does not catch every possible bug.

## tsc

`tsc` is the TypeScript compiler. It checks our code for type errors and generates JavaScript that we can run with Node.js. Compiling and running are two separate steps.

```bash
npx tsc
node dist/hello.js
```

The first command compiles the project. The second runs the generated file. After changing and saving a TypeScript file, compile again to update its JavaScript output.

## tsconfig.json

`tsconfig.json` is the settings file for the TypeScript compiler. It tells the compiler how to handle our project, including which files to compile, where to save output, and how to check types. We create it once and change its settings when needed.

- `npx tsc --init`: creates the settings file once.
- `npx tsc`: compiles using those settings.
- `npx tsc hello.ts`: compiles that file without using `tsconfig.json`.

## src and dist

- `src`: the TypeScript files you write.
- `dist`: the files the compiler generates.

These folders keep our original code separate from generated code. We edit files in `src`, then let the compiler update `dist`. Generated JavaScript can be created again from the TypeScript source.

```text
src/hello.ts -> dist/hello.js
```

`rootDir` sets the source folder. `outDir` sets the output folder. `include` selects files to compile.
The compiler creates `dist` when generating output, but does not run the code.

## Watch mode

Watch mode keeps the compiler running and watches our source files. When we save a change, it automatically compiles again, so we do not need to keep typing the compile command. It updates the output files but does not run the program.

```bash
npx tsc --watch
```

Press `Ctrl + C` to stop. Use `npx tsc --noEmit` to check types without generating files.

## Primitive values

A primitive is a basic value, such as a number, string, or boolean. When we assign it to another variable, the value is copied. Giving the second variable a new value does not affect the first variable.

Types: `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`.

```ts
let a = 10;
let b = a;
b = 20; // a is still 10
```

## References

A reference points to an object or array. When we assign an object to another variable, we copy this reference, not the whole object. Both variables then refer to the same object, so changes to its contents are visible through both.

```ts
let first = { name: "Kajim" };
let second = first;
second.name = "Ali"; // first.name is also "Ali"
```

Assigning a completely new object to one variable is different: it changes what that variable refers to, without replacing the other variable's object.

## Arrays

An array holds a list of values. In TypeScript, we can specify which types its items may have by writing the type followed by `[]`. For example, `number[]` allows numbers, while `string[]` allows strings.

```ts
let scores: number[] = [80, 90];
let names: string[] = ["Kajim", "Sufyan"];
```

## Objects

An object groups related data into named properties, such as a user's name and age. An object type describes which properties are required and what types their values should have. TypeScript checks the object against that description.

```ts
let user: { name: string; age: number } = {
    name: "Kajim",
    age: 22
};
```

## Type inference

Type inference means TypeScript figures out a type from the value or surrounding code, without us writing it explicitly. For example, a variable starting with `22` is usually inferred as a number. Leaving out a type annotation does not automatically make the variable `any`.

```ts
let age = 22; // TypeScript infers number
// age = "hello"; // Error: age expects a number
```

## Type annotations

A type annotation is a type we write ourselves after a colon. It tells TypeScript what values we want to allow, instead of relying only on inference. Annotations are useful when we want to state a clear rule for a variable.

```ts
let age: number = 22;
```

## Union types

A union lets a value have one of several allowed types. We separate those types with `|`, meaning "or". For example, `number | null` allows a number or `null`, but not a string or boolean.

```ts
let age: number | null = null;
let items: (string | number)[] = ["Book", 5];
```

## any

`any` allows any kind of value and skips normal type checking for its use. TypeScript may let us call a method that the actual value does not have, causing an error when the program runs. Prefer a known type or a suitable union when possible.

```ts
let value: any = 22;
value.toUpperCase(); // Fails when run
```

## unknown

`unknown` can hold any kind of value, but TypeScript does not let us assume what that value is. Before using a string method or another type-specific feature, we must check its type. This gives us more protection than `any`.

```ts
let value: unknown = "hello";
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

## void

`void` describes a function whose return value is not meant to be used. A common example is a function that only prints a message and finishes without a `return` value. Printing a string does not mean the function returns a string: printing shows a value, while returning gives it back to the caller.

## null

`null` is a value we commonly use to deliberately represent "no value". For example, a user name can be `null` when nobody is logged in. It is different from an empty string: `""` is still a string value.

```ts
let userName: string | null = null;
```

## undefined

`undefined` usually means a value has not been assigned or was not found. For example, a variable declared without a starting value contains `undefined`. We can also assign it explicitly when the variable's type allows it.

```ts
let name: string | undefined;
console.log(name); // undefined
```

## never

`never` represents a value that cannot occur. As a function's return type, it means the function does not finish normally and return to its caller, such as a function that always throws an error or loops forever. Unlike `never`, a `void` function can finish normally.

## Tuples

A tuple describes an array whose positions have specific types. In a simple tuple such as `[string, number]`, exactly two values are expected: a string first and a number second. Changing their order or assigning extra values causes a type error.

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

An enum groups related values under names, such as order statuses or directions. We access a member using a dot, like `OrderStatus.Pending`. A regular enum can be used as a type and also becomes a JavaScript object when compiled.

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

An interface gives a reusable name to an object's shape: the properties it should have and their types. TypeScript checks objects against this description. The interface itself does not create an object or store its values.

```ts
interface User {
    name: string;
    age: number;
}

let user: User = { name: "Kajim", age: 22 };
```

Both properties are required here. The same interface can be used for many objects.

## Extending interfaces

Extending an interface lets us reuse an existing interface's properties and add more. We use the `extends` keyword instead of repeating the shared properties. The new interface includes the original requirements, while the original interface stays unchanged.

```ts
interface Admin extends User {
    role: string;
}

let admin: Admin = { name: "Kajim", age: 22, role: "manager" };
```

`Admin` requires `name`, `age`, and `role`. The original `User` interface stays unchanged.

## Type aliases

A type alias gives a name to a type using the `type` keyword. We can then reuse that name wherever we need the same type. It can name a simple type, a union, a tuple, or an object type.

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

A class is a blueprint for creating objects with similar data and behaviour. Properties hold an object's data, while methods are actions it can perform. Creating an object from a class gives us an actual object we can work with.

```ts
class Device {
    name = "iPhone";
    price = 99999;
    category = "Electronics";
}
```

TypeScript infers the property types from their values. Class names usually start with a capital letter.

## new and object references

Each call to `new Device()` creates a separate object and returns a reference to it. The variable stores that reference. In contrast, assigning `d1` to another variable copies the reference to the existing object; it does not create another object.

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

A constructor is a special part of a class that runs when we create an object with `new`. It can receive inputs and use them to set up the object's starting values. This lets different objects begin with different names, prices, or other data.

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

A constructor parameter property is a shortcut for declaring a property and assigning an input to it. For example, `public name: string` inside a constructor creates the object's `name` property and automatically stores the supplied name in it. We do not need a separate property declaration or assignment for that parameter.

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

Access modifiers tell TypeScript where a class property or method may be accessed. They help separate the parts that outside code can use from the parts meant for the class itself or its child classes. These rules are checked by TypeScript while developing the code.

| Modifier | Where it can be accessed |
| --- | --- |
| `public` | Inside and outside the class. This is the default. |
| `private` | Only inside the class that declares it. |
| `protected` | Inside the class and its child classes. |

Use `public` for members that outside code should access. Use `private` for details handled only inside the declaring class. Use `protected` when child classes also need access, while outside code should not access the member directly.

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

## Getters and setters

A getter (`get`) runs when we read a property and returns its value.

A setter (`set`) runs when we assign a value to that property. 
They let us run code when reading or changing data, while using normal property syntax.

A setter is useful for checking a new value before saving it. For example, student marks should stay between 0 and 100. If the new marks are outside that range, we can reject them and keep the previous value.pus

```ts
class Student {
    private storedMarks: number = 0;

    get marks(): number {
        return this.storedMarks;
    }

    set marks(newMarks: number) {
        if (newMarks < 0 || newMarks > 100) {
            console.log("Invalid marks");
            return;
        }

        this.storedMarks = newMarks;
    }
}

let student = new Student();
console.log(student.marks); // Getter runs: 0

student.marks = 85; // Setter runs and saves 85
console.log(student.marks); // Getter runs: 85

student.marks = 120; // Prints "Invalid marks"
console.log(student.marks); // Still 85
```

- `student.marks` reads the value through the getter.
- `student.marks = 85` sends 85 to the setter as `newMarks`.
- Use property syntax, not `student.marks()`.
- `storedMarks` holds the actual value. Using a separate property avoids repeatedly calling the getter or setter from inside itself.

In the condition, `||` means "or": reject marks below 0 or above 100. The early `return` stops the setter before it saves an invalid value. Both 0 and 100 are allowed.
