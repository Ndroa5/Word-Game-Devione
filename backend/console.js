import readline from "readline";
import { scoreWord } from "./src/services/wordService.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🎮 Word Game CLI");
console.log("Unesi englesku reč (ili 'exit' za izlaz):");

function startPrompt() {
  rl.question("> ", (input) => {
    const word = input.trim().toLowerCase();

    if (word === "exit") {
      console.log("👋 Kraj igre!");
      rl.close();
      return;
    }

    const result = scoreWord(word);
    if (!result.valid) {
      console.log(`❌ ${result.reason}`);
    } else {
      console.log(`✅ "${result.word}" → score: ${result.score}`);
      console.log(
        `   palindrome: ${result.isPalindrome}, almost: ${result.isAlmostPalindrome}, unique: ${result.uniqueLetters}`
      );
    }

    startPrompt();
  });
}

startPrompt();
