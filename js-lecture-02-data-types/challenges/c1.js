/*
C1 - Bill Calculator

Instructions:
- Create a function called calcBill
- It takes amount (number), tipPercent (number), and splitBy (number) as parameters
- Calculate the tip: amount * tipPercent / 100
- Calculate total: amount + tip
- Calculate perPerson: total / splitBy
- Return an object with: tip, total, perPerson
- Round each value to 2 decimal places using .toFixed(), then convert back to a number
*/

function calcBill(amount, tipPercent, splitBy) {
  // write your code here
   let tip = (amount * tipPercent) / 100;
  let total = amount + tip;
  let perPerson = total / splitBy;

  return {
    tip: Number(tip.toFixed(2)),
    total: Number(total.toFixed(2)),
    perPerson: Number(perPerson.toFixed(2))
  };
}

module.exports = calcBill;
