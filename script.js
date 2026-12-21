// Where the backend lives. On the live site, use the Render server.
// Anywhere else (your Mac), use the server running on your own computer.
// Replace YOUR-SERVICE with your Render service's name.
const API_URL = location.hostname.endsWith("github.io")
  ? "https://investment-calculator-bekp.onrender.com"
  : "http://localhost:3000";

const form = document.getElementById("calc-form");
const result = document.getElementById("result");
const saveForm = document.getElementById("save-form");
const saveStatus = document.getElementById("save-status");
const list = document.getElementById("scenario-list");

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// Read the four boxes. Both forms need this, so it's a function.
function readInputs() {
  return {
    initial: Number(document.getElementById("initial").value),
    monthly: Number(document.getElementById("monthly").value),
    rate: Number(document.getElementById("rate").value),
    years: Number(document.getElementById("years").value),
  };
}

// 1. Calculate: same as before, all in the browser
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const inputs = readInputs();
  const answer = calculateGrowth(inputs.initial, inputs.monthly, inputs.rate, inputs.years);
  result.textContent =
    "After " + inputs.years + " years you'd have " + money.format(answer.balance) +
    ". You put in " + money.format(answer.contributed) +
    ", and " + money.format(answer.growth) + " of that is growth. Kya karenge itni dhan rashi ka?";
});

// 2. Load saved scenarios from the backend and show them in the list
async function loadScenarios() {
  saveStatus.textContent = "Loading saved scenarios (the free server can take a minute to wake up)...";
  try {
    const response = await fetch(API_URL + "/api/scenarios"); // GET request
    const scenarios = await response.json();
    list.innerHTML = ""; // clear the old list
    for (const s of scenarios) {
      const item = document.createElement("li");
      // textContent, never innerHTML, for anything a user typed:
      // it shows the text as text, so nobody can inject code into the page.
      item.textContent = s.name + ": " + money.format(s.initial) + " + " + money.format(s.monthly) +
        "/month at " + s.rate + "% for " + s.years + " years = " + money.format(s.balance);
      list.appendChild(item);
    }
    saveStatus.textContent = scenarios.length === 0 ? "Nothing saved yet." : "";
  } catch (error) {
    saveStatus.textContent = "Couldn't reach the server. Is it running?";
  }
}

// 3. Save: send the current numbers plus a name to the backend
saveForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  const body = readInputs();
  body.name = document.getElementById("scenario-name").value;

  saveStatus.textContent = "Saving...";
  try {
    const response = await fetch(API_URL + "/api/scenarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body), // turn the object into JSON text
    });
    if (!response.ok) throw new Error("Server said " + response.status);
    document.getElementById("scenario-name").value = "";
    await loadScenarios(); // refresh the list so the new one appears
  } catch (error) {
    saveStatus.textContent = "Saving failed: " + error.message;
  }
});

loadScenarios(); // fill the list as soon as the page opens
