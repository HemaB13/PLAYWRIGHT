// ============================================
// null vs undefined in JavaScript
// ============================================

/*
SIMPLE EXPLANATION:
- undefined: "No value assigned yet" (JavaScript's default)
- null: "Intentionally no value" (explicitly set by programmer)
*/

console.log("===== 1. UNDEFINED =====");
// Undefined happens automatically in these cases:

// Case 1: Variable declared but not assigned
let x;
console.log(x); // undefined
console.log(typeof x); // "undefined"

// Case 2: Function with no return statement
function noReturn() {
  console.log("This function doesn't return anything");
}
console.log(noReturn()); // undefined

// Case 3: Missing function parameters
function greet(name) {
  console.log(name); // If name is not passed, it's undefined
}
greet(); // undefined

// Case 4: Accessing non-existent object property
const person = { name: "John" };
console.log(person.age); // undefined (age doesn't exist)

console.log("\n===== 2. NULL =====");
// Null is explicitly set by the programmer to mean "no value"

// Case 1: Explicitly assigning null
let y = null;
console.log(y); // null
console.log(typeof y); // "object" (quirk of JavaScript!)

// Case 2: Function that returns null
function getUserData() {
  return null; // Programmer explicitly returns null
}
console.log(getUserData()); // null

console.log("\n===== 3. COMPARISON =====");

let a;
let b = null;

console.log(a == b); // true (loose equality - both mean "no value")
console.log(a === b); // false (strict equality - different types)

console.log(typeof a); // "undefined"
console.log(typeof b); // "object" (this is a famous JavaScript bug!)

console.log("\n===== 4. REAL-WORLD EXAMPLES =====");

// Example 1: Checking if value exists
const result = null;

if (result === null) {
  console.log("Result is intentionally null (no value set by programmer)");
}

// Example 2: Checking if variable was declared
let myVar;

if (myVar === undefined) {
  console.log("myVar was never assigned a value");
}

// Example 3: API responses
const apiResponse = {
  userId: 123,
  email: "user@example.com",
  phone: null // API explicitly returned null (no phone on file)
  // address: undefined (not included in response - would be undefined if accessed)
};

console.log(apiResponse.phone); // null (intentional, no phone)
console.log(apiResponse.address); // undefined (property doesn't exist)

console.log("\n===== 5. BEST PRACTICE =====");

// Use null when YOU want to explicitly say "no value"
let userInput = null;

// Don't use undefined - JavaScript will assign it automatically
// let userInput = undefined; // DON'T DO THIS

// Check for both null and undefined
function isNoValue(value) {
  return value == null; // This checks for both null and undefined
}

console.log(isNoValue(null)); // true
console.log(isNoValue(undefined)); // true
console.log(isNoValue("John")); // false

console.log("\n===== SUMMARY =====");
console.log(`
undefined = JavaScript's automatic "no value" (happens by default)
null = Programmer's intentional "no value" (you must set it)

Think of it like:
- undefined: A variable that was never given a value
- null: A variable that was given "nothing" as a value
`);
