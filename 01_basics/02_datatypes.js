"use strict"; // Enables modern JavaScript rules

const age = 32;
const name = "nehru";
let weight;

// Number
// Safe integer range: -(2^53 - 1) to (2^53 - 1)

// BigInt
// String -> "Hello"
// Boolean -> true / false
// null -> intentional absence of value
// undefined -> value not assigned

// Object

console.log(typeof age);       // number
console.log(typeof undefined); // undefined
console.log(typeof null);      // object (historical JavaScript bug)