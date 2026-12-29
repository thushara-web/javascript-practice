// 1. Basic Arrow Function
const greet = () => {
    console.log("Hello JavaScript");
};

greet();


// 2. Arrow Function with Parameters
const add = (a, b) => {
    return a + b;
};

console.log("Addition:", add(10, 20));


// 3. Single Parameter
const square = n => n * n;

console.log("Square:", square(5));


// 4. Multiple Parameters
const multiply = (a, b) => a * b;

console.log("Multiplication:", multiply(5, 4));


// 5. Conditional Arrow Function
const checkEven = n => {
    return n % 2 === 0 ? "Even" : "Odd";
};

console.log("Number:", checkEven(8));