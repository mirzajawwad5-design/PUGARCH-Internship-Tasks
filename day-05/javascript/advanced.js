// Scope
let message = "Hello";

function greet() {
    console.log(message);
}

// Hoisting
sayHello();

function sayHello() {
    console.log("Welcome");
}

// Closure
function counter() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const count = counter();
count();
count();

// Callback
function task(callback) {
    callback();
}

task(() => console.log("Task completed"));

// Promise
const promise = new Promise(resolve => {
    resolve("Success");
});

promise.then(result => console.log(result));

// Async/Await
async function display() {
    try {
        const result = await promise;
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

display();