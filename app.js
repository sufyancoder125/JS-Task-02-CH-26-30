// ----------------------
// 1. Positive Integer Input
// ----------------------
var num1 = +prompt("Enter a positive integer:");

document.write("<h3>Positive Integer</h3>");
document.write("Number: " + num1 + "<br>");
document.write("Round off value: " + Math.round(num1) + "<br>");
document.write("Floor value: " + Math.floor(num1) + "<br>");
document.write("Ceil value: " + Math.ceil(num1) + "<br><br>");


// ----------------------
// 2. Negative Floating Number
// ----------------------
var num2 = +prompt("Enter a negative floating-point number:");

document.write("<h3>Negative Floating Number</h3>");
document.write("Number: " + num2 + "<br>");
document.write("Round off value: " + Math.round(num2) + "<br>");
document.write("Floor value: " + Math.floor(num2) + "<br>");
document.write("Ceil value: " + Math.ceil(num2) + "<br><br>");


// ----------------------
// 3. Absolute Value
// ----------------------
var num3 = +prompt("Enter any number to show its absolute value:");
document.write("<h3>Absolute Value</h3>");
document.write("Absolute value of " + num3 + " is " + Math.abs(num3) + "<br><br>");


// ----------------------
// 4. Dice Simulator (1–6)
// ----------------------
var dice = Math.floor(Math.random() * 6) + 1;
document.write("<h3>Dice Value</h3>");
document.write("Random dice value: " + dice + "<br><br>");


// ----------------------
// 5. Coin Toss Simulator
// ----------------------
var coin = Math.floor(Math.random() * 2) + 1;
document.write("<h3>Coin Toss</h3>");

if (coin === 1) {
  document.write("Random Coin Value: HEADS<br><br>");
} else {
  document.write("Random Coin Value: TAILS<br><br>");
}


// ----------------------
// 6. Random Number (1–100)
// ----------------------
var rand100 = Math.floor(Math.random() * 100) + 1;
document.write("<h3>Random Number (1 to 100)</h3>");
document.write("Random number: " + rand100 + "<br><br>");


// ----------------------
// 7. User Weight Parsing
// ----------------------
var weight = prompt("Enter your weight:");
var parsedWeight = parseFloat(weight);

document.write("<h3>User Weight</h3>");
document.write("Your weight is: " + parsedWeight + " kilograms<br><br>");


// ----------------------
// 8. Secret Number Guessing Game
// ----------------------
var secret = Math.floor(Math.random() * 10) + 1;
var guess = +prompt("Guess a number between 1 and 10:");

document.write("<h3>Secret Number Game</h3>");

if (guess === secret) {
  document.write("Congratulations! You guessed the correct number: " + secret + "<br>");
} else {
  document.write("Wrong guess! The secret number was: " + secret + "<br>");
}
