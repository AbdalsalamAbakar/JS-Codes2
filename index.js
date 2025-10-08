// hour
// if hour is between 6am and 12pm: Good morning!
// if hour is between 12pm and 6pm: Good afternoon!
// otherwise: Good evening!
let hour = 13;
if (hour >= 6 && hour < 12) {
    console.log("Good morning!");
} else if (hour >= 12 && hour < 18) {
    console.log("Good afternoon!");
} else {
    console.log("Good evening!");
}


// switch example
let day;
let date = new Date().getDay();
switch (date) {
    case 0:
        day = "Monday";
        break;
    case 1:
        day = "Tuesday";
        break;
    case 2:
        day = "Wednesday";
        break;
    case 3:
        day = "Thursday";
        break;
    case 4:
        day = "Friday";
        break;
    case 5:
        day = "Saturday";
        break;
    case 6:
        day = "Sunday";
        break;
}
console.log("Today is " + day);

// marking exam score using switch
let score = 85;
let grade;
switch (true) {
    case (score >= 90):
        grade = "A";
        break;
    case (score >= 80):
        grade = "B";
        break;
    case (score >= 70):
        grade = "C";
        break;
    case (score >= 60):
        grade = "D";
        break;
    default:
        grade = "F";
}
console.log("Your grade is " + grade);

// nested if statements 
let age = 25;
let name = "Abdalsalam";
if (age >= 18) {
    console.log("You are an adult.")
    if (name === "Abdalsalam") {
        console.log("Welcome, Abdalsalam!");
    }
    else {
        console.log("Welcome, guest!");
    }
}


// function syntax
function greet() {
    console.log("welcome to my site");
}
greet();

// Global scope
let Name2 = "Halima";
function printName() {
    console.log(Name2);
}
printName();

// Local scope
function printAge() {
    let age2 = 30;
    console.log(age2);
}
printAge();

//parameter example
function calculenum(num1, num2) {
    return num1 + num2;
}
console.log(calculenum(5, 10));


//function expression
let multiply = function (num1, num2) {
    return num1 * num2;
}
console.log(multiply(5, 10));

function HappyBirthDay(username, age) {
    console.log('happy birth day to you');
    console.log('happy birth day to you');
    console.log('happy birth day dear you');
    console.log(`you are ${age} years old`);
}
HappyBirthDay('Abdalsalam', 28);


// return statement
function add(x, y){
    return x + y;
}
console.log(add(10, 20));

function subtract(x, y){
    return x - y;
}
console.log(subtract(10, 5));

// using function with if condition
function isEven(num) {
    if (num % 2 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log(isEven(4));

let name3 = "Abdalsalam Abakar Abdalkareem Bakr"; 
let Age = 28;
let isAstudent = true;

document.getElementById("p1").textContent = `My Name Is: ${name3}`;
document.getElementById('p2').textContent = `I am ${Age} years old`;
document.getElementById('p3').textContent = `I am enrolled at school: ${isAstudent}`;




let Age1 = 20;
console.log(`you are ${Age1} years old`);


// arithmetic operators
let graduates = 100;
graduates = graduates + 2;
graduates = graduates - 2;
graduates = graduates % 2;
graduates = graduates / 2;
graduates = graduates ** 2;

console.log(graduates);
