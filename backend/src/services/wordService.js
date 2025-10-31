import {
  normalize,
  isPalindrome,
  isAlmostPalindrome,
} from "../utils/palindrome.js";
import wordList from "word-list-json";

// Pretvaramo rečnik u Set radi bržeg pretraživanja
const dictionary = new Set(wordList.map((w) => w.toLowerCase()));

// Funkcija za proveru da li je reč u engleskom rečniku
export function isEnglishWord(word) {
  const w = normalize(word);
  return !!w && dictionary.has(w);
}

// Glavna funkcija za bodovanje reči
export function scoreWord(rawWord) {
  const word = normalize(rawWord);

  // Provera da li sadrži samo slova
  if (!word || !/^[a-z]+$/.test(word)) {
    return { valid: false, reason: "Word must contain only letters [a-z]." };
  }

  // Provera da li postoji u rečniku
  if (!isEnglishWord(word)) {
    return {
      valid: false,
      reason: "Word is not a valid English dictionary word.",
    };
  }

  // Računanje bodova
  const uniqueLetters = new Set(word).size;
  const palindrome = isPalindrome(word);
  const almost = !palindrome && isAlmostPalindrome(word);

  // 1 poen za svako jedinstveno slovo
  // +3 ako je palindrome
  // +2 ako je almost palindrome
  let score = uniqueLetters;
  if (palindrome) score += 3;
  else if (almost) score += 2;

  return {
    valid: true,
    word,
    score,
    isPalindrome: palindrome,
    isAlmostPalindrome: almost,
    uniqueLetters,
  };
}
