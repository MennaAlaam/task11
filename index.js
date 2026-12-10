let a = 15;
let b = 30;
let c = 20;

if (a > b && a > c) {
    console.log(a);
}
else if (b > a && b > c) {
    console.log(b);let grade = 85;

if (grade >= 90) {
    console.log("Excellent");
}
else if (grade >= 80) {
    console.log("Very Good");
}
else if (grade >= 65) {
    console.log("Good");
}
else {
    console.log("Fail");
}let password = "12345";

if (password === "12345") {
    console.log("Login Successful");
}
else {
    console.log("Wrong Password");
}let year = 2024;

if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    console.log("Leap Year");
}
else {
    console.log("Not Leap Year");
}let sum = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        sum = sum + i;
    }
}

console.log(sum);for (let i = 10; i >= 1; i--) {
    console.log(i);
}
let num =5;

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}for (let i = 1; i <= 30; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}
let num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial = factorial * i;
}

console.log(factorial);let count = 0;

for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        count++;
    }
}

console.log(count);
}
else {
    console.log(c);
}