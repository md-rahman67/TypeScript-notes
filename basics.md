# TypeScript Basics

[Back to notes index](notes.md)

## TypeScript

TypeScript is JavaScript with a system for checking types. A type tells us what kind of value something is, such as a string, number, or boolean. TypeScript helps catch mistakes while we write code, before we run it.

For example, if a variable should hold a number, TypeScript warns us when we assign a string to it. Our JavaScript knowledge still applies, and TypeScript does not catch every possible bug.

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

