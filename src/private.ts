/*
Sample practice: private

1. Create a class called Counter.
2. Add a private count property with the starting value 0.
3. Add a public increase method that adds 1 to count.
4. Add a public showCount method that prints count.
5. Create a Counter object, call increase twice, then call showCount.
6. Try reading count directly from outside the class. Notice the error,
   then comment out that line so your project can pass type checking.

Expected output: 2.
Hint: use this.count inside the class. Outside code must use its public methods.

Write your code below.
*/

class Counter{
    private count: number = 0;

    public increase(){
        this.count++;
    }

    public showCount(){
        console.log(this.count);
    }
}

let counter = new Counter();
counter.increase();
counter.increase();
counter.showCount();
