/*
Practice 1: Generic function

Create a function named wrapInArray.
1. Accept one value of a generic type.
2. Return an array containing that value.
3. Keep the input's type. Do not use any.
4. Try calling it with 10, "Hello", and true.

Expected results:
- 10 becomes [10], with type number[].
- "Hello" becomes ["Hello"], with type string[].
- true becomes [true], with type boolean[].

Hint: if the input type is T, what is the type of an array of T?
Try letting TypeScript infer the type from each input.
*/

// Write your generic function and calls here.

function wrapInArray<T>(value:  T): T[] {
   return [value];
}

// console.log(wrapInArray(10));
// console.log(wrapInArray("Hello"));
// console.log(wrapInArray(true));



/*
Practice 2: Generic interface

Create an interface named Box with a generic type.
1. Give it a value property that uses the generic type.
2. Give it a label property that is always a string.
3. Create a Box<number> with value 100 and label "Price".
4. Create a Box<string> with value "Kajim" and label "Name".
5. Print both objects.
6. Try assigning a string to the number box's value. Read the error,
   then comment out that invalid line.

Hint: the generic type changes value's type, but label stays a string.
An interface describes the objects; it does not create them.
*/

// Write your generic interface and objects here.

interface Box<T>{
   value:  T,
   label: string
};

const b1: Box<number> = {
   value: 123,
   label: "Marvel"
};

const b2: Box<string> = {
   value: "Kajim",
   label: "Name"
};

// console.log(b1)
// console.log(b2)


/*
Practice 3: Generic class

Create a class named StorageBox with a generic type.
1. Declare a public item property using that type.
2. Write a constructor that accepts an item of that type.
3. Store the input in this.item using a normal assignment.
4. Add a getItem method that returns the stored item.
5. Create one object with input 50 and another with input "Book".
6. Call getItem on both objects and print the results.
7. Try replacing the number object's item with a string. Read the
   error, then comment out that invalid line.

Expected results: 50 and "Book".
Hint: use the same generic type for the property, constructor input,
and method return type. Try creating the objects without explicitly
writing <number> or <string>; the constructor inputs allow inference.
*/

// Write your generic class and objects here.

class StorageBox<T>{
   public item: T;

   constructor(value: T){
      this.item = value;
   }

   getItem(){
      return this.item;
   }
}

const c1 = new StorageBox(50);
const c2 = new StorageBox("Book");
// c1.item = 100;

console.log(c1.getItem());
console.log(c2.getItem());


