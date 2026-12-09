// 1. Dynamically Typed Language: Runtime par variable ka type decide hota hai
const score = 100;
const scoreValue = 100.3;
const isLoggedIn = false;
const outsideTemp = null;
let userEmail; // undefined

// 2. Symbol (Uniqueness ke liye) & BigInt
const id = Symbol('123');
const anotherId = Symbol('123');
console.log(id === anotherId); // false (same value ke baad bhi unique)
const bigNumber = 3456543576654356754n;

// 3. Reference (Non-Primitive) Types: Array, Object, Function
const heroes = ["shaktiman", "naagraj", "doga"];
let myObj = { name: "Arsh", age: 18 };
const myFunction = function() {
    console.log("Hello World");
};

// 4. typeof Interview Cheat-Sheet
console.log(typeof outsideTemp); // "object" (famous JS quirk!)
console.log(typeof myFunction);  // "function" (actually object function)
console.log(typeof heroes);      // "object"
console.log(typeof id);          // "symbol"