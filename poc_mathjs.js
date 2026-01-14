const { evaluate } = require('mathjs');

console.log("Testing Math.js Capabilities:\n");

// 1. Basic Arithmetic
console.log("1.2 * (2 + 4.5) =", evaluate('1.2 * (2 + 4.5)'));

// 2. Trigonometry (Default is radians, need to handle deg)
console.log("sin(90 deg) =", evaluate('sin(90 deg)'));
console.log("cos(pi) =", evaluate('cos(pi)'));

// 3. Exponents and Roots
console.log("sqrt(16) =", evaluate('sqrt(16)'));
console.log("2^3 =", evaluate('2^3'));

// 4. Complex Chain
console.log("log(1000, 10) + 5! =", evaluate('log(1000, 10) + 5!'));

// 5. Floating point check
console.log("0.1 + 0.2 =", evaluate('0.1 + 0.2')); 
