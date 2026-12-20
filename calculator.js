// The maths lives here, apart from the page, so we can test it on its own.
// Give it the four inputs and it returns the final balance, how much
// you put in, and how much of the balance is growth.
function calculateGrowth(initial, monthly, yearlyRate, years) {
  const monthlyRate = yearlyRate / 100 / 12;
  let balance = initial;
  for (let month = 1; month <= years * 12; month++) {
    balance = balance * (1 + monthlyRate); // add this month's growth
    balance = balance + monthly;           // then add this month's contribution
  }

  const contributed = initial + monthly * years * 12;
  return {
    balance: balance,
    contributed: contributed,
    growth: balance - contributed,
  };
}

// Browsers ignore this part. It lets Node.js, which will run our tests
// later, load calculateGrowth from this file.
if (typeof module !== "undefined") {
  module.exports = { calculateGrowth };
}
