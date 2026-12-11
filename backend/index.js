function oddNUmbers(num) {
  if (num % 2 === 0) {
    return console.log(`${num} is positive number`);
  }
  return console.log(`${num} is odd number`);
}

oddNUmbers(10);
oddNUmbers(5);

// String array
const fruits = ["apple", "banana", "mango"];

// Number array
const numbers = [10, 20, 30, 40];

// Mixed array
const mixed = ["hello", 42, true, null];

//map function
const new_nums = numbers.map((num) => num % 2 === 0);
console.log(new_nums);

// filter
const positive = numbers.filter((num) => num % 2 === 0);
console.log(positive);

// reduce
const sum = numbers.reduce((curr, acc) => curr + acc);
console.log(sum);

// reduce
const sum_mixed = mixed.reduce((curr, acc) => curr + acc);
console.log(sum_mixed);

console.log("shift num", numbers.unshift(89), numbers);

console.log("slice", numbers.slice(0, 3));

for (let i = 0; i < 4; i++) {
  console.log(i);

  for (let j = 0; j < 3; j++) {
    console.log(j);
  }
}
