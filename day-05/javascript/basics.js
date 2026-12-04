// Variables
let name = "Jawwad";
const age = 23;

// Data Types
let isStudent = true;

// Function
function add(a, b) {
    return a + b;
}

// Arrow Function
const multiply = (a, b) => a * b;

// Array
const fruits = ["Apple", "Mango", "Banana"];

// Object
const employee = {
    name: "Rahul",
    age: 25
};

// Destructuring
const { name: employeeName } = employee;

// Spread
const newFruits = [...fruits, "Orange"];

// Rest
function total(...numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

// Template Literal
console.log(`Hello ${name}`);
console.log(add(10, 20));
console.log(multiply(5, 2));
console.log(employeeName);
console.log(newFruits);
console.log(total(10, 20, 30));