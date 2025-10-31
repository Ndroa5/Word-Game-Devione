export function normalize(word) {
  return (word || "").toLowerCase().replace(/[^a-z]/g, "");
}

export function isPalindrome(s) {
  const w = normalize(s);
  let i = 0,
    j = w.length - 1;
  while (i < j) {
    if (w[i] !== w[j]) return false;
    i++;
    j--;
  }
  return w.length > 0;
}

export function isAlmostPalindrome(s) {
  const w = normalize(s);
  if (!w) return false;
  let i = 0,
    j = w.length - 1;
  let removed = 0;

  while (i < j) {
    if (w[i] === w[j]) {
      i++;
      j--;
      continue;
    }
    if (removed === 1) return false;
    const skipLeft = isStrictPalindromeRange(w, i + 1, j);
    const skipRight = isStrictPalindromeRange(w, i, j - 1);
    return skipLeft || skipRight;
  }
  return false;
}

function isStrictPalindromeRange(w, l, r) {
  while (l < r) {
    if (w[l] !== w[r]) return false;
    l++;
    r--;
  }
  return true;
}
