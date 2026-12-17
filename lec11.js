// array

const myArr = [0, 1, 2, 3, 4, 5]
const myHeroes = ["shaktiman", "naagraj"] // example superhero array

const myArr2 = new Array(1, 2, 3, 4)
console.log(myArr[1]); // 1 (zero-based indexing)
// Adds value at the end of the array
myArr.push(6)
myArr.push(7)

// Removes the last value from the array
myArr.pop()

// Adds value at the start (shifts all existing elements)
myArr.unshift(9)

// Removes the first value from the array
myArr.shift()

console.log(myArr);
console.log(myArr.includes(9)); // false (boolean)
console.log(myArr.indexOf(9));  // -1 (not found)
console.log(myArr.indexOf(3));  // 3

const newArr = myArr.join()

console.log(myArr);          // [ 0, 1, 2, 3, 4, 5 ]
console.log(newArr);         // 0,1,2,3,4,5
console.log(typeof newArr);  // string
console.log("A ", myArr); // Original: [ 0, 1, 2, 3, 4, 5 ]

const myn1 = myArr.slice(1, 3)

console.log(myn1);        // [ 1, 2 ]
console.log("B ", myArr); // Original unchanged: [ 0, 1, 2, 3, 4, 5 ]

const myn2 = myArr.splice(1, 3)
console.log("C ", myArr); // Original modified: [ 0, 4, 5 ]
console.log(myn2);        // Removed portion: [ 1, 2, 3 ]
