function calculate(a, b, operator) {
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);
  
  if (isNaN(num1) || isNaN(num2)) return "";

  let result = 0;

  switch (operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      if (num2 === 0) return "Error";
      result = num1 / num2;
      break;
    default:
      return "";
  }

  // Handle floating point precision issues (e.g. 0.1 + 0.2)
  // We round to a reasonable precision to strip tiny floating point errors
  return Math.round(result * 10000000000) / 10000000000;
}

// Export for Node.js (Jest)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculate };
} else {
  // Export for Browser
  window.calculateFn = calculate;
}
