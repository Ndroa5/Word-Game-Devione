import express from "express";
import cors from "cors";
import wordsRoute from "./src/routes/words.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/words", wordsRoute);

app.get("/health", (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ API running on http://localhost:${PORT}`)
);
