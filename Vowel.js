const words = ["sky", "apple", "rhythm", "orange", "fly", "umbrella"];

const vowelWords = words.filter(word => /[aeiouAEIOU]/.test(word));

console.log(vowelWords);
// Output: ["apple", "orange", "umbrella"]
