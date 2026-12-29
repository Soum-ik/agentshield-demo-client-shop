import express from "express";
import { basketTotal } from "./basket.js";
import { loadRates } from "./rates.js";

const rates = loadRates();

const app = express();
app.use(express.json());
app.post("/basket", (req, res) => res.json(basketTotal(req.body?.lines ?? [], rates)));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Corner Shop on http://localhost:${port}/basket`));
