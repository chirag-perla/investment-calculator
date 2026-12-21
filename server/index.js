// Our backend: a small web server that answers requests at /api/...
const express = require("express");
const { calculateGrowth } = require("../calculator.js"); // reuse the same tested maths

const app = express();
app.use(express.json()); // let us read JSON sent in request bodies

// Where saved scenarios live for now: a plain list in the server's memory.
// Lesson 11 swaps this for a real database.
const scenarios = [];
let nextId = 1;

// GET /api/health: a quick "are you alive?" check
app.get("/api/health", function (req, res) {
  res.json({ status: "ok" });
});

// GET /api/scenarios: send back every saved scenario
app.get("/api/scenarios", function (req, res) {
  res.json(scenarios);
});

// POST /api/scenarios: save a new scenario
app.post("/api/scenarios", function (req, res) {
  const { name, initial, monthly, rate, years } = req.body;

  // Never trust what arrives from outside. Check it before saving.
  if (!name || [initial, monthly, rate, years].some((n) => typeof n !== "number")) {
    return res.status(400).json({ error: "Send a name and four numbers." });
  }

  const answer = calculateGrowth(initial, monthly, rate, years);
  const scenario = { id: nextId++, name, initial, monthly, rate, years, balance: Math.round(answer.balance) };
  scenarios.push(scenario);
  res.status(201).json(scenario); // 201 means "created"
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Server running at http://localhost:" + port);
});
