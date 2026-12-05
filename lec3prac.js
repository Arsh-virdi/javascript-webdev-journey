let score = "33abc";
let valueInNumber = Number(score);
console.log(typeof valueInNumber, valueInNumber); // number, NaN

console.log(Number(null));      // 0
console.log(Number(undefined)); // NaN
console.log(Boolean(""));       // false
console.log(Boolean("Arsh"));   // true

// String vs Number Operations
console.log("1" + 2 + 2); // "122"
console.log(1 + 2 + "2"); // "32"