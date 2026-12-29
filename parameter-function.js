// 1. One Parameter
function greet(name) {
    console.log("Hello " + name);
}

greet("Rahul");


// 2. Multiple Parameters
function add(a, b) {
    console.log("Addition:", a + b);
}

add(10, 20);


// 3. Return Statement
function multiply(a, b) {
    return a * b;
}

console.log("Multiplication:", multiply(5, 4));


// 4. Default Parameters
function welcome(name = "Guest") {
    console.log("Welcome " + name);
}

welcome();
welcome("Rahul");


// 5. Three Parameters
function student(name, age, course) {
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Course:", course);
}

student("Rahul", 22, "JavaScript");


// 6. Rest Parameters
function total(...numbers) {
    return numbers.reduce((sum, n) => sum + n, 0);
}

console.log("Total:", total(10, 20, 30, 40));