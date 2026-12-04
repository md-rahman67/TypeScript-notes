/*
Sample practice: protected

1. Create a class called Person.
2. Add a protected name property with the starting value "Kajim".
3. Create a Student class that extends Person.
4. Inside Student, add a public introduce method that prints the name.
5. Create a Student object and call introduce from outside the class.
6. Try reading name directly from outside the class. Notice the error,
   then comment out that line so your project can pass type checking.

Expected output: Kajim.
Hint: a child class can use this.name because name is protected.
Extra check: if name were private, could Student access it?

Write your code below.
*/

class Person {
    protected name: string = "Kajim";
}

class Student extends Person {
    introduce(){
        console.log(this.name);
    }
}

let std = new Student();
std.introduce();
