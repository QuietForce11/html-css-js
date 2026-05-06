// Variables
let age =30;
age =30;
console.log(age);
const  num= 28;
console.log(num)

//Data types
const name = 'John';   //text
// const age = 30;        //Number
const rating = 5.5;    //Number
const isCool = true;   //Boolean
const x = null;        //Null
const y =undefined;    //Undefined
let z;
console.log(typeof rating);

//Functions
function greet() {
    console.log ("Hello");
}
greet();

function addNums (num1, num2) {
console.log(num1 +num2);
}
addNums(5,12);

alert ('WELCOME')


// Conditions
if (age>=18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Loop
for (let i = 1; i <= 5; i++) {
    console.log(i);   
}


//Arrays
let fruits = ["apple", "banana", "orange"];
fruits.push('mangoes');
fruits.unshift("pears")
console.log(fruits);


// Objects
let user = {
    name: "John",
    age: 20
};
console.log(user);
