/*
Sample practice: public

1. Create a class called Product.
2. Add a public name property with the starting value "Notebook".
3. Create an object of Product.
4. Print its name from outside the class.
5. Change its name to "Pen" from outside the class, then print it again.

Expected output: Notebook, then Pen.
Hint: public properties can be accessed inside and outside the class.

Write your code below.
*/

class Product {
    public name: string = "Notebook";
}

let product = new Product();
console.log(product.name); // Output: Notebook

product.name = "Pen";
console.log(product.name); // Output: Pen
