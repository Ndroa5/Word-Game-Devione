import { Router } from "express";
import { scoreWord } from "../services/wordService.js";

const router = Router();

router.post("/", (req, res) => {
  const { word } = req.body || {};
  if (typeof word !== "string" || !word.trim()) {
    return res
      .status(400)
      .json({ error: "Field 'word' is required (string)." });
  }

  const result = scoreWord(word);
  if (!result.valid) {
    return res.status(422).json({ error: result.reason });
  }

  req.app.locals.history = req.app.locals.history || [];
  req.app.locals.history.push({
    word: result.word,
    score: result.score,
    ts: Date.now(),
  });

  return res.json({
    word: result.word,
    score: result.score,
    isPalindrome: result.isPalindrome,
    isAlmostPalindrome: result.isAlmostPalindrome,
    uniqueLetters: result.uniqueLetters,
  });
});

router.get("/", (req, res) => {
  const hist = (req.app.locals.history || [])
    .slice(-50)
    .sort((a, b) => b.score - a.score);
  res.json(hist);
});

export default router;
