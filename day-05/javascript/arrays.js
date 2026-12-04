const numbers = [10, 20, 30, 40, 50];

// map
console.log(numbers.map(num => num * 2));

// filter
console.log(numbers.filter(num => num > 20));

// reduce
console.log(numbers.reduce((sum, num) => sum + num, 0));

// find
console.log(numbers.find(num => num > 20));

// some
console.log(numbers.some(num => num > 40));

// every
console.log(numbers.every(num => num > 5));

// sort
const values = [40, 10, 30, 20];

console.log(values.sort((a, b) => a - b));