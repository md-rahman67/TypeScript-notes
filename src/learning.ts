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
console.log(apple);