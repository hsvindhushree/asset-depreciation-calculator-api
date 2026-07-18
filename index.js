const express = require("express");

const app = express();

app.use(express.json());

app.post("/calculate_asset_depreciation", (req, res) => {
  const { cost, salvage, duration } = req.body;

  if (cost == null || salvage == null || duration == null) {
    return res.status(400).json({
      message: "Please provide cost, salvage and duration",
    });
  }

  if (duration <= 0) {
    return res.status(400).json({
      message: "Duration must be greater than 0",
    });
  }

  if (cost <= salvage) {
    return res.status(400).json({
      message: "Cost must be greater than salvage value",
    });
  }

  const yearlyDepreciation = (cost - salvage) / duration;

  const years = [];

  for (let i = 1; i <= duration; i++) {
    years.push({
      year: i,
      depreciation: yearlyDepreciation,
    });
  }

  res.json({
    yearlyDepreciation,
    years,
  });
});

app.listen(3000, () => {
  console.log("Server running");
});
