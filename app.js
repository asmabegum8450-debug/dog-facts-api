const express = require("express");
const facts = require("./dog_facts");

const app = express();

app.get("/facts", (req, res) => {
  const { number } = req.query;

  if (number === undefined) {
    return res.json({ facts, success: true });
  }

  const n = Number(number);

  if (!Number.isInteger(n)) {
    return res.status(400).json({
      success: false,
      error: "Query parameter 'number' must be an integer."
    });
  }

  if (n < 1) {
    return res.status(400).json({
      success: false,
      error: "Query parameter 'number' must be >= 1."
    });
  }

  return res.json({
    facts: facts.slice(0, n),
    success: true
  });
});

module.exports = app;
