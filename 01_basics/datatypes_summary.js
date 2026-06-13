// ================= PRIMITIVE DATA TYPES =================

// 7 Primitive Types:
// String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 100;          // Number
const scoreValue = 100.3;   // Number (no separate float type in JS)

const isLoggedIn = false;   // Boolean
const outsideTemp = null;   // Intentional absence of value
let userEmail;              // undefined (value not assigned yet)

// Symbol creates a UNIQUE value every time
const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id === anotherId); // false

// Even though both have the same description ('123'),
// each Symbol is unique.

// const bigNumber = 3456543576654356754n; // BigInt


// ================= REFERENCE (NON-PRIMITIVE) TYPES =================

// Arrays, Objects, Functions are reference types

const heros = ["shaktiman", "naagraj", "doga"];

let myObj = {
    name: "hitesh",
    age: 22,
};

const myFunction = function () {
    console.log("Hello world");
};


// ================= TYPEOF RESULTS =================

console.log(typeof anotherId); // "symbol"

// Common interview questions:
//
// typeof 100          -> "number"
// typeof "Nehru"      -> "string"
// typeof true         -> "boolean"
// typeof undefined    -> "undefined"
// typeof null         -> "object"  <-- historical JS bug
// typeof Symbol()     -> "symbol"
// typeof 123n         -> "bigint"
// typeof []           -> "object"
// typeof {}           -> "object"
// typeof function(){} -> "function"