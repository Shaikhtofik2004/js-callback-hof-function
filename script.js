// JavaScript CallBack Function

function greet(name, callback) {
    console.log(`Hello, ${name}`);
    callback();
}

function sayGoodbye() {
    console.log('Goodbye!');
}

greet('Tofik', sayGoodbye);


// Output:
// Hello, Tofik
// Goodbye!



// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// JavaScript Higher Order Function

// Example 1: Function ko argument ke taur pe pass karna
function sayHello(name) {
    console.log(`Hello, ${name}`);
}

function greet(callback) {    // yaha "callback" ek parameter hai
    callback('Tofik');        // yaha "Tofik" argument hai
}

greet(sayHello);          // yaha "sayHello" function ko argument banake bheja  






// Example 2: Function ko return karna
function outer() {
    return function inner() {        // yaha inner ek function hai jo return ho raha hai
        console.log("Hello from inner function");
    }
}

let result = outer();    // outer ko call kiya, usne ek function return kar diya
result();          // "Hello from inner function"