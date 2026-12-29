// 1. Basic Callback
function greet(callback) {
    console.log("Hello");
    callback();
}

function welcome() {
    console.log("Welcome to JavaScript");
}

greet(welcome);


// 2. Callback with Parameters
function calculate(a, b, callback) {
    return callback(a, b);
}

function add(x, y) {
    return x + y;
}

console.log("Addition:", calculate(10, 20, add));


// 3. Anonymous Callback
function message(callback) {
    callback();
}

message(function() {
    console.log("Anonymous callback executed");
});


// 4. Arrow Callback
function multiply(a, b, callback) {
    console.log("Multiplication:", callback(a, b));
}

multiply(5, 4, (x, y) => x * y);


// 5. setTimeout Callback
setTimeout(() => {
    console.log("Executed after 2 seconds");
}, 2000);