// Dates

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate); // object

// Creating specific dates:
// Note: Months start from 0 in JavaScript when passed as numbers (0 = January)
// let myCreatedDate = new Date(2023, 0, 23)
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// let myCreatedDate = new Date("2023-01-14") // YYYY-MM-DD (Month starts at 01)
let myCreatedDate = new Date("01-14-2023")    // MM-DD-YYYY (Common in India/US)
// console.log(myCreatedDate.toLocaleString());

// Timestamps (Milliseconds since January 1, 1970 UTC)
let myTimeStamp = Date.now()

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// Convert milliseconds to seconds (common interview question):
// console.log(Math.floor(Date.now() / 1000));

// Extracting individual date & time components
let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1); // +1 so end-users see 1-12 instead of 0-11
console.log(newDate.getDay());       // Day of week (0 = Sunday, 1 = Monday, ...)

// String interpolation example:
// `${newDate.getDay()} and the time `

// Customizing output with toLocaleString()
newDate.toLocaleString('default', {
    weekday: "long",
})
