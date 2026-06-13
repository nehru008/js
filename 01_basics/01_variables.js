// const is used for values that should never be reassigned
// let is used for variables whose value can change later
// var is an older way of declaring variables (generally avoid using it)
// Variable declared without let/const/var (not recommended)
// Variable declared but not initialized
// Its value is currently undefined

const accountId = 2324513513;
let accountEmail = "nehruupsx@gamil.com";
var accoountPass = "fejfmem";
accountCity = "Ranchi";
let accountState;


// accountId = 2; // ❌ Not Allowed because accountId is declared with const

// var is avoided because it is function-scoped, allows redeclaration, and has hoisting behavior that can lead to bugs. let and const provide block scope and safer variable management.

console.log(accountId);
accountEmail = "MEFKLM@GMAIL";
accoountPass = "3113RSF";
accountCity = "jaipur";

// Displays multiple values in a table format
console.table([
    accoountPass,   // Updated password
    accountCity,    // Updated city
    accountId,      // Constant account ID
    accountEmail,   // Updated email
    accountState    // undefined (not assigned any value)
]);