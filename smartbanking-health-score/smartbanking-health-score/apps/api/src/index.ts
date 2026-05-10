import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "SmartBank Financial Health Score™"
  });
});

app.get("/v1/sample-score", (_req, res) => {
  res.json({
    healthScore: 68,
    category: "Fair",
    pillarScores: {
      incomeStability: 82,
      spendingDiscipline: 55,
      savingsStrength: 44,
      debtCreditRisk: 61,
      cashFlowResilience: 73
    }
  });
});

const port = Number(process.env.PORT || 4000);

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
