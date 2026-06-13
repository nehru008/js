// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);


// JavaScript automatically converts strings to numbers
// when using comparison operators (<, >, <=, >=)

// console.log("2" > 1);   // true  -> Number("2") = 2
// console.log("02" > 1);  // true  -> Number("02") = 2

// -------------------- NULL --------------------

console.log(null > 0);   
// false
// null is converted to 0 for relational comparisons
// 0 > 0 => false

console.log(null == 0);  
// false
// Equality (==) treats null specially.
// null is only loosely equal to undefined.

console.log(null >= 0);  
// true
// null is converted to 0
// 0 >= 0 => true

// This creates a confusing situation:
// null > 0  => false
// null == 0 => false
// null >= 0 => true

// -------------------- UNDEFINED --------------------

console.log(undefined == 0);  
// false
// undefined is not equal to 0

console.log(undefined > 0);   
// false
// undefined becomes NaN
// Any comparison with NaN is false

console.log(undefined < 0);   
// false
// undefined becomes NaN
// Any comparison with NaN is false

// -------------------- STRICT EQUALITY --------------------

// === checks both VALUE and TYPE

console.log("2" === 2);  
// false
// "2" is a string
// 2 is a number
// Different types => false

// Compare with ==

console.log("2" == 2);   
// true
// "2" is converted to Number(2)
// 2 == 2 => true

