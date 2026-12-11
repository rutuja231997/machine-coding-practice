const sentence = "the quick brown fox";

console.log("Upper:   ", sentence.toUpperCase());
console.log("Words:   ", sentence.split(" "));
console.log("Replaced:", sentence.replace("fox", "dog"));
console.log("Includes 'quick'?", sentence.includes("quick"));

const name = "Sam";
console.log(`Template literal -> Hello, ${name}!`);
