/*
Sample practice: getters and setters

Create a Student class that stores a student's marks.

1. Add a private storedMarks property of type number, starting at 0.
2. Add a getter named marks that returns storedMarks.
3. Add a setter named marks that receives a number.
4. The setter should accept marks from 0 to 100, including both limits.
5. If the input is below 0 or above 100, print "Invalid marks" and
   keep the previous value. Otherwise, save the new value.
6. Create a Student object and try these steps:
   - Read and print marks: expect 0.
   - Assign 85, then read and print marks: expect 85.
   - Assign 120: expect "Invalid marks"; marks should still be 85.
   - Assign -5: expect "Invalid marks"; marks should still be 85.
   - Assign 0, then read and print marks: expect 0.
   - Assign 100, then read and print marks: expect 100.

Hints:
- A getter returns a value. A setter receives the assigned value.
- Use this.storedMarks inside the getter and setter.
- Use if/else for the validation.
- Outside the class, use student.marks to read and student.marks = 85
  to assign. Do not call marks() like a normal method.

Write your code below.
*/

class Student {
   private storedMarks: number = 0;

   get marks(){
      return this.storedMarks;
   }

   set marks(newMarks: number){
      if(newMarks < 0 || newMarks > 100){
         console.log("Invalid Marks");
         return;
      }

      this.storedMarks = newMarks;
   }
}

// Read and print marks: expect 0.
//    - Assign 85, then read and print marks: expect 85.
//    - Assign 120: expect "Invalid marks"; marks should still be 85.
//    - Assign -5: expect "Invalid marks"; marks should still be 85.
//    - Assign 0, then read and print marks: expect 0.
   // - Assign 100, then read and print marks: expect 100.

let std = new Student();
// console.log(std.marks); // output: 0;

std.marks = 85;
// console.log(std.marks); // output: 85;

// std.marks = 120;
// std.marks = 120;
// std.marks = 0;
std.marks = 100;
console.log(std.marks); // output: "invalid marks";
