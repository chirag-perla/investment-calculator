// 1. Find the form and the result box on the page, using their ids
const form = document.getElementById("calc-form");
const result = document.getElementById("result");

// 2. Run this code whenever the Calculate button submits the form
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the browser from reloading the page

  // 3. Read what the user typed. Inputs give text, so convert to numbers
  const initial = Number(document.getElementById("initial").value);
  const monthly = Number(document.getElementById("monthly").value);
  const yearlyRate = Number(document.getElementById("rate").value);
  const years = Number(document.getElementById("years").value);

  // 4. Do the maths (calculateGrowth lives in calculator.js)
  const answer = calculateGrowth(initial, monthly, yearlyRate, years);

  // 5. Format as dollars and show it on the page
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  result.textContent =
    "After " + years + " years you'd have " + money.format(answer.balance) +
    ". You put in " + money.format(answer.contributed) +
    ", and " + money.format(answer.growth) + " of that is growth. Kya karenge itni dhan rashi ka?";
});
