// Q1
let number1 = 5;
let number2 = 3;
let sum = number1 + number2;
console.log("Sum of " + number1 + " and " + number2 + " is " + sum);
// Q2
let sub = number1 - number2;
let multi = number1 * number2;
let division = number1 / number2;
let modulus = number1 % number2;
console.log("Substraction : " + sub);
console.log("Multiplication : " + multi);
console.log("Division : " + division);
console.log("Modulus : " + modulus);

// Q3

// a.
let myVar;
// b.
console.log("Value after variable declaration is: " + myVar);
// c.
myVar = 5;
// d.
console.log("Initial value: " + myVar);
// e.
myVar++;
// f.
console.log("Value after increment is: " + myVar);
// g.
myVar += 7;
// h.
console.log("Value after addition is: " + myVa);
// i.
myVar--;
// j.
console.log("Value after decrement is: " + myVar);
// k.
let remainder = myVar % 3;
// l.
console.log("The remainder is: " + remainder);

// Q4
let ticketPrice = 600;
let totalCost = ticketPrice * 5;
console.log("Total cost to buy 5 tickets is " + totalCost + "PKR");
// Q5
let tableNum = 4;
document.writ("<h3>Table of " + tableNum + "</h3>");
for (let i = 1; i <= 10; i++) {
  console.log(tableNum + " x " + i + " = " + tableNum * i);
}
// Q6
let celsius = 25;
let cToF = (celsius * 9) / 5 + 32;
console.log(celsius + "°C is " + cToF + "°F");

let fahrenheit = 70;
let fToC = ((fahrenheit - 32) * 5) / 9;
console.log(fahrenheit + "°F is " + fToC + "°C");

// Q7
let priceItem1 = 650;
let priceItem2 = 1;
let qtyItem1 = 3;
let qtyItem2 = 7;
let shippingCharges = 100;

let totalCost1 =
  priceItem1 * qtyItem1 + priceItem2 * qtyItem2 + shippingCharges;

console.log("<h2>Shopping Cart</h2>");
console.log("Price of item 1 is " + priceItem1);
console.log("Quantity of item 1 is " + qtyItem1);
console.log("Price of item 2 is " + priceItem2);
console.log("Quantity of item 2 is " + qtyItem2);
console.log("Shipping Charges " + shippingCharges);
console.log("Total cost of your order is " + totalCost1 + " PKR");

// Q8
let totalMarks = 980;
let obtainedMarks = 804;
let percentage = (obtainedMarks / totalMarks) * 100;

console.log("<h2>Marks Sheet</h2>");
console.log("Total marks: " + totalMarks);
console.log("Marks obtained: " + obtainedMarks);
console.log("Percentage: " + percentage + "%");

// Q9
let totalPKR = 10 * 104.8 + 25 * 28;
console.log("<h2>Currency in PKR</h2>");
console.log("Total Currency in PKR: " + totalPKR);

//  Q10
let number4 = 5;
let result2 = ((number4 + 5) * 10) / 2;

console.log("Result: " + result2 + "<br><hr>");

// Q11
let currentYear = 2025;
let birthYear = 2004;
let age1 = currentYear - birthYear;
let age2 = age1 - 1;
console.log("Current Year: " + currentYear);
console.log("Birth Year: " + birthYear);
console.log("They are either " + age1 + " or " + age2 + " years old");

// Q12
let radius = 20;
let pi = 3.142;
let circumference = 2 * pi * radius;
let area = pi * radius * radius;

console.log("Radius of a circle: " + radius);
console.log("The circumference is " + circumference);
console.log("The area is " + area);

// Q13
let snack = "Chocolate Chip";
let currentAge = 20;
let maxAge = 65;
let perDay = 3;
let totalNeeded = (maxAge - currentAge) * 365 * perDay;

console.log("Favourite Snack: " + snack);
console.log("Current age: " + currentAge);
console.log("Estimated Maximum Age: " + maxAge);
console.log("Amount of snacks per day: " + perDay);
console.log(
  "You will need " +
    totalNeeded +
    " " +
    snack +
    " to last you until the ripe old age of " +
    maxAge
);
