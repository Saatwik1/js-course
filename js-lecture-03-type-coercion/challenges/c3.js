/*
C3 - Clean Input

Instructions:
- Create a function called cleanInput
- It takes an object with name, age, and active properties
- name might be a number or have extra spaces (convert to trimmed string)
- age might be a string (convert to number, return 0 if invalid)
- active might be a string "true" or "false" (convert to actual boolean)
- Return a new object with all values properly typed and cleaned
*/

function cleanInput(input) {
  // write your code here
   let {name, age, active} = input;

  return {
    name: String(name).trim(),
    age: Number.isNaN(Number(age)) ? 0 : Number(age),
    active: active === true || active === "true"
  };
}

module.exports = cleanInput;
