# Classes

[Back to notes index](notes.md)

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

## Abstract classes

An abstract class is a base class that other classes can extend. TypeScript does not allow us to create an object directly from it using `new`. It can contain ready-made methods and abstract methods that have no implementation yet.

An abstract method describes a required method without writing its code. A non-abstract child class must provide that code, unless it already inherits an implementation. This is useful when classes share some behaviour but need different versions of other behaviour.

```ts
abstract class Animal {
    sleep(): void {
        console.log("Sleeping");
    }

    abstract makeSound(): void;
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Woof!");
    }
}

let dog = new Dog();
dog.sleep();     // "Sleeping": inherited from Animal
dog.makeSound(); // "Woof!": implemented in Dog

// let animal = new Animal(); // Error: Animal is abstract
```

`sleep()` already has code, so Dog can reuse it. `makeSound()` has no code in Animal, so Dog must supply an implementation. A Cat class could provide a different sound while reusing the same sleep method.

### Normal methods vs abstract methods

A normal parent method already has code. A child class can use it without writing its own version. An abstract method has no code, so a non-abstract child class cannot leave it unimplemented.

| Parent method | What the child class must do |
| --- | --- |
| Normal method with code | It can inherit the method as it is. |
| Abstract method without code | It must provide the missing implementation. |

The main benefit is sharing common code while requiring specific behaviour from child classes. Abstract classes are useful when this structure fits the problem; they are not required for every class.

