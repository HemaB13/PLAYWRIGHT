// ============================================
// All Number Types in JavaScript
// ============================================

console.log("===== 1. INTEGERS (Whole Numbers) =====");

// Simple integers
let intA = 10;
let intB = -25;
let intC = 0;

console.log(intA); // 10
console.log(intB); // -25
console.log(intC); // 0
console.log(typeof intA); // "number"

// Large integers (with underscores for readability - ES2021)
let largeNum = 1_000_000;
let billion = 1_000_000_000;

console.log(largeNum); // 1000000
console.log(billion); // 1000000000

console.log("\n===== 2. FLOATING POINT NUMBERS (Decimals) =====");

// Decimal numbers
let float1 = 3.14;
let float2 = -2.5;
let float3 = 0.5;
let float4 = 9.99;

console.log(float1); // 3.14
console.log(float2); // -2.5
console.log(float3); // 0.5
console.log(typeof float1); // "number"

// Very small decimal
let tiny = 0.00001;
console.log(tiny); // 0.00001

console.log("\n===== 3. SCIENTIFIC NOTATION =====");

// Scientific notation for very large or very small numbers
let scientific1 = 1e2; // 1 * 10^2 = 100
let scientific2 = 2.5e3; // 2.5 * 10^3 = 2500
let scientific3 = 1e-2; // 1 * 10^-2 = 0.01
let scientific4 = 3.5e-4; // 3.5 * 10^-4 = 0.00035

console.log(scientific1); // 100
console.log(scientific2); // 2500
console.log(scientific3); // 0.01
console.log(scientific4); // 0.00035

// Very large number
let huge = 5e10; // 50000000000
console.log(huge); // 50000000000

// Very small number
let verySmall = 1e-10;
console.log(verySmall); // 0.0000000001

console.log("\n===== 4. SPECIAL NUMBER VALUES =====");

// Infinity (positive)
let posInfinity = Infinity;
let calcInfinity = 1 / 0;

console.log(posInfinity); // Infinity
console.log(calcInfinity); // Infinity
console.log(typeof Infinity); // "number"

// Negative Infinity
let negInfinity = -Infinity;
let negCalc = -1 / 0;

console.log(negInfinity); // -Infinity
console.log(negCalc); // -Infinity

// NaN (Not-a-Number)
let notANumber = NaN;
let calcNaN = "hello" * 5;
let undefinedOp = undefined + 10;

console.log(notANumber); // NaN
console.log(calcNaN); // NaN
console.log(undefinedOp); // NaN
console.log(typeof NaN); // "number" (quirk: NaN is technically a number type!)

// Important: NaN is not equal to itself!
console.log(NaN === NaN); // false
console.log(NaN == NaN); // false (use isNaN() instead)

console.log("\n===== 5. CHECKING FOR SPECIAL VALUES =====");

// Check for Infinity
console.log(isFinite(100)); // true
console.log(isFinite(Infinity)); // false
console.log(isFinite(-Infinity)); // false

// Check for NaN (proper way)
console.log(isNaN(NaN)); // true
console.log(isNaN(100)); // false
console.log(isNaN("hello")); // true (converts string first)

// Better NaN check (Number.isNaN)
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN(100)); // false
console.log(Number.isNaN("hello")); // false (doesn't convert)

console.log("\n===== 6. NUMBER PROPERTIES & LIMITS =====");

// Maximum and Minimum numbers
console.log(Number.MAX_VALUE); // 1.7976931348623157e+308 (largest)
console.log(Number.MIN_VALUE); // 5e-324 (smallest positive)
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991 (largest safe integer)
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991 (smallest safe integer)

// Check if number is safe (within safe range)
console.log(Number.isSafeInteger(100)); // true
console.log(Number.isSafeInteger(9007199254740992)); // false (exceeds max safe)

console.log("\n===== 7. NUMBER CONVERSION & PARSING =====");

// Parsing integers from strings
console.log(parseInt("42")); // 42
console.log(parseInt("42.99")); // 42 (removes decimal)
console.log(parseInt("hello")); // NaN
console.log(parseInt("FF", 16)); // 255 (hexadecimal)

// Parsing floats from strings
console.log(parseFloat("3.14")); // 3.14
console.log(parseFloat("3.14abc")); // 3.14
console.log(parseFloat("hello")); // NaN

// Converting to number
console.log(Number("42")); // 42
console.log(Number("3.14")); // 3.14
console.log(Number("hello")); // NaN
console.log(Number(true)); // 1
console.log(Number(false)); // 0

console.log("\n===== 8. NUMBER OPERATIONS & METHODS =====");

let num = 3.14159;

// Rounding
console.log(Math.round(num)); // 3
console.log(Math.floor(num)); // 3 (round down)
console.log(Math.ceil(num)); // 4 (round up)
console.log(num.toFixed(2)); // "3.14" (string with 2 decimals)

// Absolute value
console.log(Math.abs(-42)); // 42

// Power and square root
console.log(Math.pow(2, 3)); // 8 (2^3)
console.log(Math.sqrt(16)); // 4

// Min and Max
console.log(Math.min(10, 5, 20, 3)); // 3
console.log(Math.max(10, 5, 20, 3)); // 20

// Random number
console.log(Math.random()); // 0 to 1 (random decimal)
let randomInt = Math.floor(Math.random() * 10); // 0-9
console.log(randomInt);

console.log("\n===== 9. HEXADECIMAL & OCTAL NUMBERS =====");

// Hexadecimal (starts with 0x)
let hex1 = 0xFF; // 255
let hex2 = 0x10; // 16
let hex3 = 0xAB; // 171

console.log(hex1); // 255
console.log(hex2); // 16
console.log(hex3); // 171

// Octal (starts with 0o) - ES6
let octal1 = 0o10; // 8
let octal2 = 0o77; // 63

console.log(octal1); // 8
console.log(octal2); // 63

// Binary (starts with 0b) - ES6
let binary1 = 0b1010; // 10
let binary2 = 0b11111111; // 255

console.log(binary1); // 10
console.log(binary2); // 255

console.log("\n===== 10. BIGINT (For Very Large Integers) =====");

// Regular numbers have precision limit
let maxSafe = 9007199254740991;
console.log(maxSafe + 1 === maxSafe + 2); // true (precision lost!)

// BigInt (ends with 'n' or wrap in BigInt())
let bigNum1 = 123456789012345678901234567890n;
let bigNum2 = BigInt("123456789012345678901234567890");

console.log(bigNum1); // 123456789012345678901234567890n
console.log(bigNum2); // 123456789012345678901234567890n
console.log(typeof bigNum1); // "bigint"

// BigInt operations (only with other BigInts)
console.log(10n + 20n); // 30n
console.log(10n * 2n); // 20n
// console.log(10n + 5); // ERROR! Can't mix BigInt and regular numbers

console.log("\n===== 11. PRECISION ISSUES & SOLUTIONS =====");

// Floating point precision problem
let result = 0.1 + 0.2;
console.log(result); // 0.30000000000000004 (not 0.3!)
console.log(result === 0.3); // false

// Solution: Use toFixed() or epsilon comparison
console.log(result.toFixed(1)); // "0.3"
let epsilon = 0.0001;
console.log(Math.abs(result - 0.3) < epsilon); // true

console.log("\n===== 12. PRACTICAL EXAMPLES =====");

// Example 1: Temperature
let celsius = 25.5;
let fahrenheit = (celsius * 9/5) + 32;
console.log(`${celsius}°C = ${fahrenheit.toFixed(1)}°F`);

// Example 2: Money (be careful with decimals!)
let price = 19.99;
let quantity = 3;
let total = price * quantity;
console.log(`Total: $${total.toFixed(2)}`);

// Example 3: Percentage calculation
let score = 85;
let maxScore = 100;
let percentage = (score / maxScore) * 100;
console.log(`Score: ${percentage}%`);

// Example 4: Age calculation
let birthYear = 2000;
let currentYear = 2024;
let age = currentYear - birthYear;
console.log(`Age: ${age} years`);

console.log("\n===== SUMMARY: ALL NUMBER TYPES =====");
console.log(`
1. INTEGERS: 42, -10, 0
2. FLOATS: 3.14, -2.5, 0.001
3. SCIENTIFIC: 1e2, 2.5e-3, 5e10
4. SPECIAL VALUES: Infinity, -Infinity, NaN
5. HEX: 0xFF (255)
6. OCTAL: 0o10 (8)
7. BINARY: 0b1010 (10)
8. BIGINT: 123456789012345678901234567890n

Remember:
- All numbers except BigInt are the "number" type
- Watch out for precision issues with decimals
- Use Number methods and Math object for operations
- NaN is "number" type but not equal to itself!
`);
