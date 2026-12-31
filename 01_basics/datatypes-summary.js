// Primitive

// 7 types: String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 100
//const score = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;
const id = Symbol('123')
const anotherid = Symbol('123')

console.log(id === anotherid);

//const bigNumber = 3657693647865475


// Reference (Non Primitive)

// Array, objects, Functions

const heros = ["Thor", "Captain America", "Iron man"];
let myObj={
    name: "Sriii",
    age: 20,
}

const myFunction = function(){
    console.log("hii Sriiii")
}

//console.log(typeof myFunction);
console.log(typeof heros);


// https://262.ecma-international.org/5.1/#sec-11.4.3

// stack (Primitive), Heap (Non_Primitive)

let myInstagram = "Soham.exe"

let anothername = myInstagram
anothername = "srijjiii"

console.log(myInstagram);
console.log(anothername);

let userOne = {
    email: "user@google.com",
    upi: "user@ybl"
}

let userTwo = userOne;

userTwo.email = "sriii@microsoft.com"

console.log(userOne.email);
console.log(userTwo.email);
