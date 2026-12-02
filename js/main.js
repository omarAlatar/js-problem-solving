//=====================================
// 1. Personalized Greeting
//=====================================

// var userName = window.prompt("what is your name?");
// var userAge = Number(window.prompt("what is your age?"));
// const timeNow = new Date();
// const year = timeNow.getFullYear();
// const DOB = year - userAge;
// console.log("Hello "+ userName +"! You are " + userAge + " years old and you were born around " + DOB )


//=====================================
//2. Currency Converter
//=====================================

// var egp = Number(window.prompt("Enter the amount you want to convert"));
// var usd = (egp / 21.18).toFixed(2)
// var eur = (egp / 18.40).toFixed(2)
// var gbp = (egp / 16.14).toFixed(2)
// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP")


//=====================================
// 3. Even or Odd Checker
//=====================================

// var userNumber = Number(window.prompt("what is your Number?"));
// if (userNumber%2 === 1){
//     console.log( userNumber + " is an odd number")
// } else if (userNumber <= 0) {
//     console.log("chose a number bigger than 0")
// } else {
//     console.log( userNumber + " is an even number")
// }


//=====================================
// 4. Time of Day Greeting 
//=====================================

// var userHour = Number(window.prompt("what is your Time?"));
// if (userHour >= 0 && userHour <= 11){
//     console.log("Good morning!")
// } else if (userHour >= 12 && userHour <= 17) {
//     console.log("Good afternoon!")
// } else if (userHour >= 18 && userHour <= 23) {
//     console.log("Good evening!")
// } else {
//     console.log("enter a valid time!!")
// }


//=====================================
// 5. Average Score Calculator
//=====================================

// var score1 =  Number(window.prompt("what is your score in 1st exam?"));
// var score2 =  Number(window.prompt("what is your score in 2nd exam?"));
// var score3 =  Number(window.prompt("what is your score in 3rd exam?"));
// var scoreAverage = ((score1 + score2 + score3) / 3).toFixed(2);
// if(score1 < 0 || score1 >100 || score2 < 0 || score2 >100 || score3 < 0 || score3 >100) {
//     console.log("enter a valid value!!")
// } else if (scoreAverage >= 50 ){
//     console.log("Average: " + scoreAverage + ", Status: Pass")
// } else{
//     console.log("Average: " + scoreAverage + ", Status: Fail")
// }


//=====================================
// 6. Simple Calculator
//=====================================

// var num1 = Number(window.prompt("what is your First number?"));
// var num2 = Number(window.prompt("what is your Second number?"));
// var operator = window.prompt("what is your Operator? (+,-,*,/)");
// if (isNaN(num1)||isNaN(num2)) {
//     console.log("enter a valid numbers!!")
// } else {
//     if (operator != "+" && operator != "-" && operator != "*" && operator != "/") {
//         console.log("enter a valid operator!!")
//     } else if (operator == "+") {
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2))
//     } else if (operator == "-") {
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2))
//     } else if (operator == "*") {
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2))
//     } else if (num2 === 0) {
//         console.log("Cannot divide by zero!")
//     } else {
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2))
//     }
// }


//=====================================
// 7. Multiplication Table
//=====================================

// var num = Number(window.prompt("what is your number?"));
// for (var i = 1; i <= 10; i++) {
//     console.log(num + " * " + i + " = " + (i*num))
// }


//=====================================
// 8. Even Numbers Printer
//=====================================

// var even = "";
// var input = 10;
// for (var i = 1; i <= input; i++) {
//     if (i % 2 === 0) {
//         even += i;
//     }
// }
// console.log(even)


//=====================================
// 9. Factorial Calculator
//=====================================

// var input = 5;
// var factorial=1;
// for (var i = input; i >= 1; i--) {
//     factorial *= i;
// }
// console.log(factorial)


//=====================================
// 10. Smallest Integer Finder
//=====================================

// var value = 50;
// var n = 1;
// while (n*n < value){
//     n++
// }
// console.log(n)


//=====================================
// 11. Value Swapper
//=====================================

// var num1 = Number(window.prompt("what is your First number?"));
// var num2 = Number(window.prompt("what is your Second number?"));
// if (isNaN(num1) || isNaN(num2)) {
//     console.log("enter a valid numbers!!")
// } else {
//     num1 = num1 + num2;
//     num2 = num1 - num2;
//     num1 = num1 - num2;
//     console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
// }


//=====================================
// 12. Movie Access Checker 
//=====================================

// var age = Number(window.prompt("what is your age?"));
// var ticket = window.prompt("Do you have a ticket? (yes/no)");
// var hasTicket = Boolean(ticket === "yes");
// var canEnter;
// if (age >= 18 || hasTicket) {
//     canEnter = true;
// } else {
//     canEnter = false;
// }
// console.log("Access granted: " + canEnter);


//=====================================
// 13. Largest Number Finder
//=====================================

// var num1 = Number(window.prompt("what is your First number?"));
// var num2 = Number(window.prompt("what is your Second number?"));
// var num3 = Number(window.prompt("what is your third number?"));
// if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
//     console.log("enter a valid numbers!!")
// } else {
//     if (num1 > num2) {
//         if (num1 > num3) {
//             console.log("Largest number is: " + num1);
//         } else {
//             console.log("Largest number is: " + num3);
//         }
//     } else {
//         if (num2 > num3) {
//             console.log("Largest number is: " + num2);
//         } else {
//             console.log("Largest number is: " + num3);
//         }
//     }
// }


//=====================================
// 14. Salary Calculator
//=====================================

// var hoursWorked = Number(window.prompt("what is your hours worked?"));
// var hourlyRate = Number(window.prompt("what is your hourly rate?"));
// if (isNaN(hoursWorked) || isNaN(hourlyRate)) {
//     console.log("enter a valid numbers!!")
// } else {
//     if (hoursWorked > 40) {
//         var regular = 40 * hourlyRate;
//         var overtime = 1.5 * (hoursWorked - 40) * hourlyRate;
//         var total = regular + overtime;
//         console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total)
//     } else {
//         var regular = hoursWorked * hourlyRate;
//         var overtime = 0;
//         var total = regular + overtime;
//         console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total)
//     }
// }


//=====================================
// 15. BMI Calculator
//=====================================

// var weight = Number(window.prompt("what is your weight(kg)?"));
// var height = Number(window.prompt("what is your height(m)?"));
// if (isNaN(weight) || isNaN(height)) {
//     console.log("enter a valid numbers!!")
// } else {
//     var bmi = (weight / (height * height)).toFixed(2);
//     if (bmi >= 30) {
//         console.log("BMI: " + bmi + " - Obese")
//     } else if (bmi < 30 && bmi >= 25) {
//         console.log("BMI: " + bmi + " - Overweight")
//     } else if (bmi < 25 && bmi >= 18.5) {
//         console.log("BMI: " + bmi + " - Normal weight")
//     } else {
//         console.log("BMI: " + bmi + " - Underweight")
//     }
// }


//=====================================
// 16. Shopping Cart Total
//=====================================

// var amount = Number(window.prompt("what is your purchase amount"));
// var tax = amount * 0.1;
// var discount;

// if (amount > 100) {
//     discount = amount * 0.05;
// } else {
//     discount = 0;
// }
// var final = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final)


//=====================================
// 17. ATM Simulator
//=====================================

// var operation = Number(window.prompt("what is your operation?(1:Balance, 2:Withdraw, 3:Deposit)"));
// var amount;
// var currentBalance;
// var newBalance;
// if (isNaN(operation)) {
//     console.log("enter a valid operation!!")
// } else {
//     if (operation == 1) {
//         currentBalance = Number(window.prompt("what is your Current Balance?"));
//         console.log("Your balance is: $" + currentBalance);
//     } else if (operation == 2) {
//         amount = Number(window.prompt("amount to Withdraw?"));
//         currentBalance = Number(window.prompt("what is your Current Balance?"));
//         newBalance = currentBalance - amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + newBalance);
//     } else if (operation == 3) {
//         amount = Number(window.prompt("amount to Deposited?"));
//         currentBalance = Number(window.prompt("what is your Current Balance?"));
//         newBalance = currentBalance + amount;
//         console.log("Deposited $" + amount + ". New balance: $" + newBalance);
//     } else {
//        console.log("enter a valid operation!!")
//     }
// }


//=====================================
// 18. FizzBuzz Easy
//=====================================

// var value = "";
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i%5 ===0){
//         value += " FizzBuzz";
//     } else if (i % 3 === 0 && i%5 !==0) {
//         value += " Fizz";
//     } else if (i % 3 !== 0 && i%5 ===0) {
//         value += " Buzz";
//     } else {
//         value += " " + i;
//     }
// }
// console.log(value)

//=====================================

// for (var i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i%5 ===0){
//         console.log("FizzBuzz")
//     } else if (i % 3 === 0 && i%5 !==0) {
//         console.log("Fizz")
//     } else if (i % 3 !== 0 && i%5 ===0) {
//         console.log("Buzz")
//     } else {
//         console.log(i)
//     }
// }


//=====================================
// 19. Star Pattern Printer
//=====================================

// var rows = Number(window.prompt("enter the number of rows?"));
// for (var i = 1; i <= rows; i++) {
//     var stars = "";
//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }


//=====================================
// 20. Sum of Digits Medium
//=====================================

// var input = window.prompt("what is your number?");
// var inputLength = input.length
// var num1 = Number(input);
// var sum = 0;
// for (var i = 1; i <= inputLength; i++) {
//     sum += num1 % 10
//     num1 = Math.floor(num1 / 10);
// }
// console.log(sum);
