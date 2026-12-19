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

  // 4. Grow the money one month at a time
  const monthlyRate = yearlyRate / 100 / 12;
  let balance = initial;
  for (let month = 1; month <= years * 12; month++) {
    balance = balance * (1 + monthlyRate); // add this month's growth
    balance = balance + monthly;           // then add this month's contribution
  }

  // 5. Split the total into money you put in and money the market made
  const contributed = initial + monthly * years * 12;
  const growth = balance - contributed;

  // 6. Format as dollars and show it on the page
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  result.textContent =
    "After " + years + " years you'd have " + money.format(balance) +
    ". You put in " + money.format(contributed) +
    ", and " + money.format(growth) + " of that is growth. Kya karenge itni dhan rashi ka?";
});
