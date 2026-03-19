#!/usr/bin/env node

/**
 * Node.js CLI Calculator Application
 * 
 * Supported Operations:
 * - Addition (+): Adds two numbers
 * - Subtraction (-): Subtracts the second number from the first
 * - Multiplication (*): Multiplies two numbers
 * - Division (/): Divides the first number by the second (with zero-division protection)
 * 
 * Usage:
 *   node calculator.js <number1> <operator> <number2>
 *   
 * Examples:
 *   node calculator.js 10 + 5      → 15
 *   node calculator.js 10 - 5      → 5
 *   node calculator.js 10 "*" 5    → 50
 *   node calculator.js 10 / 5      → 2
 */

/**
 * Performs arithmetic operations on two numbers
 * @param {number} num1 - First operand
 * @param {string} operator - Arithmetic operator (+, -, *, /)
 * @param {number} num2 - Second operand
 * @returns {number} Result of the operation
 * @throws {Error} If operator is invalid or division by zero
 */
function calculate(num1, operator, num2) {
  const a = parseFloat(num1);
  const b = parseFloat(num2);

  if (isNaN(a) || isNaN(b)) {
    throw new Error('Error: Invalid input. Both operands must be valid numbers.');
  }

  switch (operator) {
    // Addition operation
    case '+':
      return a + b;

    // Subtraction operation
    case '-':
      return a - b;

    // Multiplication operation
    case '*':
      return a * b;

    // Division operation with zero-division protection
    case '/':
      if (b === 0) {
        throw new Error('Error: Cannot divide by zero.');
      }
      return a / b;

    default:
      throw new Error(`Error: Invalid operator '${operator}'. Supported operators: +, -, *, /`);
  }
}

/**
 * Main function that handles CLI input and output
 */
function main() {
  const args = process.argv.slice(2);

  // Validate command line arguments
  if (args.length !== 3) {
    console.error('Usage: node calculator.js <number1> <operator> <number2>');
    console.error('');
    console.error('Supported operators: +, -, *, /');
    console.error('');
    console.error('Examples:');
    console.error('  node calculator.js 10 + 5');
    console.error('  node calculator.js 10 - 5');
    console.error('  node calculator.js 10 "*" 5');
    console.error('  node calculator.js 10 / 5');
    process.exit(1);
  }

  const [num1, operator, num2] = args;

  try {
    const result = calculate(num1, operator, num2);
    console.log(`${num1} ${operator} ${num2} = ${result}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

// Run the calculator if this file is executed directly
if (require.main === module) {
  main();
}

// Export for testing purposes
module.exports = { calculate };
