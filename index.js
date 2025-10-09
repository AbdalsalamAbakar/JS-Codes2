// // hour
// // if hour is between 6am and 12pm: Good morning!
// // if hour is between 12pm and 6pm: Good afternoon!
// // otherwise: Good evening!
// let hour = 13;
// if (hour >= 6 && hour < 12) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour < 18) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }


// // switch example
// let day;
// let date = new Date().getDay();
// switch (date) {
//     case 0:
//         day = "Monday";
//         break;
//     case 1:
//         day = "Tuesday";
//         break;
//     case 2:
//         day = "Wednesday";
//         break;
//     case 3:
//         day = "Thursday";
//         break;
//     case 4:
//         day = "Friday";
//         break;
//     case 5:
//         day = "Saturday";
//         break;
//     case 6:
//         day = "Sunday";
//         break;
// }
// console.log("Today is " + day);

// // marking exam score using switch
// let score = 85;
// let grade;
// switch (true) {
//     case (score >= 90):
//         grade = "A";
//         break;
//     case (score >= 80):
//         grade = "B";
//         break;
//     case (score >= 70):
//         grade = "C";
//         break;
//     case (score >= 60):
//         grade = "D";
//         break;
//     default:
//         grade = "F";
// }
// console.log("Your grade is " + grade);

// // nested if statements 
// let age = 25;
// let name = "Abdalsalam";
// if (age >= 18) {
//     console.log("You are an adult.")
//     if (name === "Abdalsalam") {
//         console.log("Welcome, Abdalsalam!");
//     }
//     else {
//         console.log("Welcome, guest!");
//     }
// }


// // function syntax
// function greet() {
//     console.log("welcome to my site");
// }
// greet();

// // Global scope
// let Name2 = "Halima";
// function printName() {
//     console.log(Name2);
// }
// printName();

// // Local scope
// function printAge() {
//     let age2 = 30;
//     console.log(age2);
// }
// printAge();

// //parameter example
// function calculenum(num1, num2) {
//     return num1 + num2;
// }
// console.log(calculenum(5, 10));


// //function expression
// let multiply = function (num1, num2) {
//     return num1 * num2;
// }
// console.log(multiply(5, 10));

// function HappyBirthDay(username, age) {
//     console.log('happy birth day to you');
//     console.log('happy birth day to you');
//     console.log('happy birth day dear you');
//     console.log(`you are ${age} years old`);
// }
// HappyBirthDay('Abdalsalam', 28);


// // return statement
// function add(x, y){
//     return x + y;
// }
// console.log(add(10, 20));

// function subtract(x, y){
//     return x - y;
// }
// console.log(subtract(10, 5));

// // using function with if condition
// function isEven(num) {
//     if (num % 2 === 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(isEven(4));

// let name3 = "Abdalsalam Abakar Abdalkareem Bakr"; 
// let Age = 28;
// let isAstudent = true;

// document.getElementById("p1").textContent = `My Name Is: ${name3}`;
// document.getElementById('p2').textContent = `I am ${Age} years old`;
// document.getElementById('p3').textContent = `I am enrolled at school: ${isAstudent}`;




// let Age1 = 20;
// console.log(`you are ${Age1} years old`);


// // arithmetic operators
// let graduates = 100;
// graduates = graduates + 2;
// graduates = graduates - 2;
// graduates = graduates % 2;
// graduates = graduates / 2;
// graduates = graduates ** 2;

// console.log(graduates);


// //multplication table 
// let num = 2;
// console.log("1 x "+num +"=", 1*num);
// console.log("2 x "+num +"=", 2*num);
// console.log("3 x "+num +"=", 3*num);
// console.log("4 x "+num +"=", 4*num);
// console.log("5 x "+num +"=", 5*num);
// console.log("6 x "+num +"=", 6*num);
// console.log("7 x "+num +"=", 7*num);
// console.log("8 x "+num +"=", 8*num);
// console.log("9 x "+num +"=", 9*num);
// console.log("10 x "+num +"=", 10*num);

// //loop
// // for loop
// let nu = 1;
// for (nu = 1; nu <= 10; nu++) {
//     console.log("this is  for loop", nu);
// }

// // another for loop example
// for (let number = 4; number <= 30; number++) {
//     console.log("this is another for loop", number);
// }
// // another for loop example
// for (let numb = 100; numb >= 1; numb--){
//     console.log("this is another for loop counting down", numb);
// }

// function multitable(num) {
//     for (let i = 1; i <= 12; i++) {
//         console.log(`${num} x ${i} = ${i * num}`);
//     }
// }
// multitable(5);
// multitable(8);
// multitable(12);

// // break 
// for (let n = 1; n <= 10; n++) {
//     console.log(n);
//     if (n === 6){
//          console.log("this is break example", n);
//         break;
//     }
// }
// // continue
// for (let n = 1; n <= 10; n++) {
//     console.log(n);
//     if (n === 5){
//          console.log("this is continue example", n);
//         continue;
//     }
// }

// //nested loop
// for (let a = 1; a <= 3; a++) {
//     console.log("outer loop", a);
//     for (let b = 1; b <= 3; b++) {
//         console.log("inner loop", b);
//     }
// }

// // while loop
// let y = 1;
// while (y <= 10) {
//     console.log("this is while loop", y);
//     y++;
// }

// do while loop
let z = 8;
while (z < 10) {
    console.log(z);
    z++;
}

let sum = 0;
for (let i = 1; i < 100; i++) {
    if (i % 2 === 0) {
        if (i % 3 === 0) {
            console.log(i);
        }
    }
    // console.log(sum += i); // sum = sum + i
}

let sum1 = 0;
for (let i = 1; i < 100; i++) {
    if (i % 2 === 0) {
       
            console.log(sum1 += i);
    }
}

let username = "";
while (username === ""){
username = window.prompt("enter your name");
}
console.log(`hello ${username}`);

let username1 = "";
while (username1 === "" || username1 === null){
username1 = window.prompt("enter your name");
}
console.log(`hello ${username1}`);