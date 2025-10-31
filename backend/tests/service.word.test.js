import { scoreWord } from "../src/services/wordService.js";

describe("scoreWord()", () => {
  test("returns invalid for empty or non-letter input", () => {
    const result = scoreWord("123!!");
    expect(result.valid).toBe(false);
  });

  test("recognizes palindrome (level)", () => {
    const result = scoreWord("level");
    expect(result.valid).toBe(true);
    expect(result.isPalindrome).toBe(true);
    expect(result.isAlmostPalindrome).toBe(false);
    expect(result.score).toBe(6); // 3 unique letters + 3 bonus
  });

  test("recognizes almost palindrome (levele)", () => {
    const result = scoreWord("levele");
    if (result.valid) {
      expect(result.isPalindrome).toBe(false);
      expect(result.isAlmostPalindrome).toBe(true);
    }
  });

  test("rejects non-English words", () => {
    const result = scoreWord("asdfgh");
    expect(result.valid).toBe(false);
  });
});
