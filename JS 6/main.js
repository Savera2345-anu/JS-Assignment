// Q1
let char = prompt("Enter a character:");

if (!isNaN(char)) {
  console.log("It's a Number");
} else {
  let ascii = char.charCodeAt(0);

  if (ascii >= 65 && ascii <= 90) {
    console.log("It's an Uppercase Letter");
  } else if (ascii >= 97 && ascii <= 122) {
    console.log("It's a Lowercase Letter");
  } else {
    console.log("It's not a number or alphabet");
  }
}

// Q2
let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");

if (num1 > num2) {
  console.log(num1 + " is larger");
} else if (num2 > num1) {
  console.log(num2 + " is larger");
} else {
  console.log("Both numbers are equal");
}

// Q3
let number = +prompt("Enter a number:");

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// Q4
let char2 = prompt("Enter a single character:").toLowerCase();

if (
  char2 === "a" ||
  char2 === "e" ||
  char2 === "i" ||
  char2 === "o" ||
  char2 === "u"
) {
  console.log("True (It's a vowel)");
} else {
  console.log("False (Because it's not a vowel)");
}

// Q5
let correctPassword = "12345";
let userPassword = prompt("Enter your password:");

if (!userPassword) {
  console.log("Please enter your password");
} else if (userPassword === correctPassword) {
  console.log(
    "Correct! The password you entered matches the original password"
  );
} else {
  console.log("Incorrect password");
}

// Q6
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

console.log(greeting);

// Q7
let time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
  console.log("Good Morning");
} else if (time >= 1200 && time < 1700) {
  console.log("Good Afternoon");
} else if (time >= 1700 && time < 2100) {
  console.log("Good Evening");
} else if (time >= 2100 && time <= 2359) {
  console.log("Good Night");
} else {
  console.log("Invalid time entered");
}
