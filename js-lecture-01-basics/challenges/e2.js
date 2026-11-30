/*
E2 - Create User

Instructions:
- Create a function called createUser
- Inside the function, create three variables:
  - name (a string)
  - age (a number)
  - isStudent (a boolean)
- Return all three as an object
*/

function createUser() {
  // write your code here
   let name = "Ali";
  let age = 20;
  let isStudent = true;

  return {
    name,
    age,
    isStudent
  };
}

module.exports = createUser;
