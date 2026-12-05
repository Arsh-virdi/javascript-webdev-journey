let x = 3;
const y = x++; // y = 3 (pehle assign, baad mein increment), x = 4

let a = 3;
const b = ++a; // b = 4 (pehle increment, baad mein assign), a = 4
console.log({ x, y, a, b });