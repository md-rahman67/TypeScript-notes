# Interfaces and Type Aliases

[Back to notes index](notes.md)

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

