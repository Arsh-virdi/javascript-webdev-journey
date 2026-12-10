// Heap (Non-Primitive) -> Reference to original value is shared

let userOne = {
    email: "user@google.com",
    upi: "user@ybl"
};

let userTwo = userOne;

userTwo.email = "hitesh@google.com";

console.log(userOne.email); // Output: "hitesh@google.com" (original object is mutated)
console.log(userTwo.email); // Output: "hitesh@google.com"