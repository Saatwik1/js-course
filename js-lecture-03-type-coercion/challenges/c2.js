/*
C2 - Parse and Calculate

Instructions:
- Create a function called parseAndCalc
- It takes two values a and b (could be strings or numbers) and an operator (string)
- Convert a and b to numbers first
- If either is NaN after conversion, return "Invalid input"
- Perform the operation based on operator: "+", "-", "*", "/"
- If operator is "/" and b is 0, return "Cannot divide by zero"
- Return the result as a number
*/

function parseAndCalc(a, b, operator) {
  // write your code here
    a = Number(a);
  b = Number(b);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return "Invalid input";
  }

  if (operator === "+") {
    return a + b;
  } else if (operator === "-") {
    return a - b;
  } else if (operator === "*") {
    return a * b;
  } else if (operator === "/") {
    return b === 0 ? "Cannot divide by zero" : a / b;
  }

}

module.exports = parseAndCalc;
