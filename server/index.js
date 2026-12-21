// Our backend: a small web server that answers requests at /api/...
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const { calculateGrowth } = require("../calculator.js"); // reuse the same tested maths

const app = express();
app.use(express.json()); // let us read JSON sent in request bodies

// CORS: browsers only let a page call an API on a *different* address if the
// API says that page is allowed. On Render, ALLOWED_ORIGIN is set to your
// GitHub Pages address. On your Mac it's unset, so "*" allows any page.
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || "*" }));

// A "pool" keeps a few connections to the database open and shares them.
// The address and password come from the DATABASE_URL setting, never from the code.
const db = new Pool({ connectionString: process.env.DATABASE_URL });

// GET /api/health: a quick "are you alive?" check
app.get("/api/health", function (req, res) {
  res.json({ status: "ok" });
});

// GET /api/scenarios: send back every saved scenario, newest first
app.get("/api/scenarios", async function (req, res) {
  const result = await db.query("SELECT * FROM scenarios ORDER BY created_at DESC");
  res.json(result.rows);
});

// POST /api/scenarios: save a new scenario
app.post("/api/scenarios", async function (req, res) {
  const { name, initial, monthly, rate, years } = req.body;

  // Never trust what arrives from outside. Check it before saving.
  if (!name || [initial, monthly, rate, years].some((n) => typeof n !== "number")) {
    return res.status(400).json({ error: "Send a name and four numbers." });
  }

  const answer = calculateGrowth(initial, monthly, rate, years);

  // $1, $2... are placeholders. The pg library sends the values separately,
  // so nobody can sneak their own SQL in through the name field.
  const result = await db.query(
    "INSERT INTO scenarios (name, initial, monthly, rate, years, balance) " +
      "VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [name, initial, monthly, rate, years, Math.round(answer.balance)]
  );
  res.status(201).json(result.rows[0]); // 201 means "created"
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Server running at http://localhost:" + port);
});
