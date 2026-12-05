function hello(name: string): string {
    return `hello ${name}`;
}

// console.log(hello("world"));

let books: (string | number)[] = ["Harry Potter", "The Hobbit", "1984", 5];

// console.log(books);

enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED",
    Returned = "RETURNED"
}

// console.log(OrderStatus.Pending); // Output: 0

interface User {
    name: string;
    age: number;
    email: string;
    isActive: boolean;
}

type id = string | number;

let userid: id = 102;
let productId: id = "Book-109";

// console.log(`User ID: ${userid}, Product ID: ${productId}`);

class device {
    name = "iPhone";
    price = 99999;
    category = "Electronics";
}

let d1 = new device();
// console.log(d1);


class Name {
   constructor(public name: string) {
    this.name = name;
   }
}


let n = new Name("Alice");
// console.log(n);

class fruit {
    constructor(public name: string, public color: string, public price: number, public quantity: string) {}
}

const apple = new fruit("Apple", "Red", 110, "1kg");
// console.log(apple);

class lol{
    static name: string = "Kajim_Intern";

    static rndNum(){
        return Math.random();
    }
}

let k = new lol();
// console.log(k);


function multiply(a: number, b: number): number{
    return a * b;
}

// console.log(multiply(5, 5));

function add(...numbers: number[]): number {
    console.log(numbers);
    const summ = numbers.reduce((sum, num) => sum + num, 0);
    return summ;
}

// console.log(add(1,2,3,4,5));

function double(value: number): number;
function double(value: string): string;

function double(value: number | string): number | string {
    if (typeof value === "number"){
        return value * 2;
    }

    return value + value;
}

console.log(double(5));
console.log(double("Hee"));