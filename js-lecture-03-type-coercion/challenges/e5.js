/*
E5 - Add Numbers Safely

Instructions:
- Create a function called safeAdd
- It takes two values a and b as parameters (they might be strings or numbers)
- Convert both to numbers first, then return their sum
- Example: safeAdd("5", "3") should return 8
*/

function safeAdd(a, b) {
  // write your code here
  return Number(a)+Number(b);
}

module.exports = safeAdd;
