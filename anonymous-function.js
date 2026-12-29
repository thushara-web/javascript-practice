// 1. Anonymous Function Expression
const greet = function() {
    console.log("Hello World");
};

greet();


// 2. Anonymous Function with Parameters
const add = function(a, b) {
    return a + b;
};

console.log("Addition:", add(10, 20));


// 3. Anonymous Function in setTimeout
setTimeout(function() {
    console.log("Hello after 2 seconds");
}, 2000);


// 4. Anonymous Function in map()
const numbers = [1, 2, 3, 4, 5];

const result = numbers.map(function(n) {
    return n * 2;
});

console.log("Map:", result);


// 5. IIFE
(function() {
    console.log("IIFE executed immediately");
})();