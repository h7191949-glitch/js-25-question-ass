//Question 1: Variable Declarations and Initialization
//Create three variables: productName(string with value "Laptop"), price(number with value 999.99), and inStock(boolean with value true).Console.log all three variables in a single statement.

//Answer-No:01
// Create variable product name
let productName = "Laptop"
//create variable price
let price = 999.99
//create variable inStock
let inStock = true
console.log("Product Name:", productName, "Price:", price, "In Stock:", inStock)

//Question 2: Mathematical Operations
//Calculate and display:
//The remainder when 27 is divided by 4
//The square of 12 (using exponentiation operator **)
//The result of incrementing 8 by 1 using the ++ operator
//The result of decrementing 15 by 2 using the -= operator

//Answer-No:02

// Remainder of 27 divided by 4
let remainder = 27 % 4
// Square of 12
let square = 12 ** 2
// Increment 8 by 1
let incrementedValue = 8
incrementedValue++
// Decrement 15 by 2
let decrementedValue = 15
decrementedValue -= 2
console.log("Remainder:", remainder, "Square:", square, "Incremented Value:", incrementedValue, "Decremented Value:", decrementedValue);

//Question 3: String Concatenation and Case Conversion
//Create two string variables: firstName = "alex" and lastName = "SMITH". Concatenate them with a space, then convert the result to proper case (first letter uppercase, rest lowercase). Also find the total length of the full name.

//Answer-No:03
// Create string variable
let firstname = "alex"
let lastname = "SMITH"
// Convert to Proper Case
let fullName = firstname + " " + lastname
let properCaseName = fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase()
// Display Total Length
let nameLength = fullName.length
console.log("Full Name:", properCaseName, "Length:", nameLength)

//Question 4: if-else Conditional Logic
//Write an if-else statement that checks a temperature variable. If temperature is above 30, console.log "Hot day". If between 20 and 30 (inclusive), console.log "Pleasant day". Otherwise, console.log "Cold day". Test with temperature = 25.

//Answer-No-04
//create variable
let temperature = 40

if (temperature > 30) { console.log("Hot day") }

else if (temperature >= 20 && temperature <= 30) { console.log("Pleasant day") }

else {
    console.log("Cold day")
}

//Question 5: Comparison Operators
//Create three comparison operations:

//Check if 15 is strictly equal to "15"
//Check if 20 is greater than 15 AND less than 25
//Check if 10 is not equal to 10 OR 5 is greater than 3

//Answer-No-05
// 1. Check 15  equal to "15"
console.log(15 === "15")

// 2. Check 20 is greater than 15 AND less than 25
console.log(20 > 15 && 20 < 25)

// 3. Check 10 is not equal to 10 OR 5 is greater than 3
console.log(10 != 10 || 5 > 3);

//Question 6: Array Manipulation - Basics
//Create an array colors with values ["red", "green", "blue"]. Then

//Add "yellow" to the end
//Remove the first element
//Insert "purple" at index 1
//Console.log the final array and its length

//Answer-No-06

let colors = ["red", "green", "blue"]

// Add "yellow" to the end
colors.push("yellow")

// Remove the first element
colors.shift();

// Insert "purple" at index 1
colors.splice(1, 0, "purple")

// Display final array
console.log(colors)

// Display array length
console.log(colors.length)

//Question 7: Array Manipulation - splice()
//Start with array fruits = ["apple", "banana", "cherry", "date", "elderberry"]. Use splice() to:

//Remove "cherry"
//Replace "date" with "dragonfruit"
//Extract the middle 3 elements into a new array

//Answer-No-07

let fruits = ["apple", "banana", "cherry", "date", "elderberry"];

// Remove "cherry"
fruits.splice(2, 1)

// Replace "date" with "dragonfruit"
fruits.splice(2, 1, "dragonfruit")

// Extract middle 3 elements
let middleFruits = fruits.slice(1, 4)

console.log(fruits)
console.log(middleFruits)

//Question 8: for Loop - Number Sequence
//Write a for loop that prints numbers from 1 to 10, but skips number 5 using continue, and stops at 8 using break. Also calculate the sum of all printed numbers.

//Answer-No-08

let sum = 0

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue
    }
    if (i === 8) {
        break
    }
    console.log(i)
    sum += i
}

console.log("Sum =", sum)

//Question 9: Nested for Loop - Pattern
//Write nested for loops to create this pattern:
//*
//**
//***
//****
//*****

//Answer-No-09

for (let i = 1; i <= 5; i++) {
    let pattern = ""
    for (let j = 1; j <= i; j++) {
        pattern += "*"
    }
    console.log(pattern);
}

//Question 10: String Methods - Search and Extract
//Given text = "The quick brown fox jumps over the lazy dog":

//Find the position of "fox"
//Extract "brown fox" using substring/slice
//Check if the text contains "dog"
//Get the character at position 10

//Answer-No-10

let text = "The quick brown fox jumps over the lazy dog"
// fox"
console.log(text.indexOf("fox"))
// Extract "brown fox"
console.log(text.slice(10, 19))
// Check  "dog"
console.log(text.includes("dog"))
//  10
console.log(text.charAt(10))

//Question 11: String Replacement
//Given sentence = "I love JavaScript and JavaScript is awesome":

//Replace the first "JavaScript" with "coding"
//Replace ALL "JavaScript" with "JS"
//Replace "awesome" with uppercase "AWESOME"

//Answer-No-11
let sentence = "I love JavaScript and JavaScript is awesome"

// Replace "JavaScript" with "coding"
console.log(sentence.replace("JavaScript", "coding"))

// Replace ALL "JavaScript" with "JS"
console.log(sentence.replaceAll("JavaScript", "JS"))

// Replac uppercase 
console.log(sentence.replace("awesome", "AWESOME"))

//Question 12: Number Rounding and Formatting
//Given num = 123.456789:

//Round to 2 decimal places
//Round to nearest integer
//Get the floor value
//Get the ceiling value
//Format to show exactly 4 decimal places

//Answer-No-12

let num = 123.456789;

// 2 dp
console.log(num.toFixed(2))

// Round
console.log(Math.round(num))

// Floor
console.log(Math.floor(num))

// Ceil
console.log(Math.ceil(num))

// 4 dp
console.log(num.toFixed(4))

//Question 13: Random Number Generation
//Generate:

//A random integer between 1 and 100 (inclusive)
//A random decimal between 0 and 1 with 3 decimal places
//A random number between 50 and 75 (inclusive)

//Answer-No-13

// 1-100
let random1 = Math.floor(Math.random() * 100) + 1
console.log(random1)

// 0-1 (3 dp)
let random2 = Math.random().toFixed(3)
console.log(random2)

// 50-75
let random3 = Math.floor(Math.random() * 26) + 50
console.log(random3)

//Question 14: Type Conversion
//Perform these conversions:

//Convert string "123" to number
//Convert string "45.67" to decimal (float)
///Convert number 789 to string
//Check the type of "true" after converting to boolean

//Answer-No-14

// String to Number
let num1 = Number("123")
console.log(num1)

// String to Float
let num2 = parseFloat("45.67")
console.log(num2)

// Number to String
let str = String(789)
console.log(str)

// Boolean Type
let value = Boolean("true")
console.log(typeof value)

/* Question 15: Date and Time Operations
Create a Date object for the current time and:

Extract the year, month (0-11), and day
Get the hours in 24-hour format
Format it as "YYYY-MM-DD"
Create a specific date for December 25, 2024 */

//Answer-No-15
let today = new Date()

// Year
console.log(today.getFullYear())

// Month
console.log(today.getMonth())

// Day
console.log(today.getDate())

// Hour
console.log(today.getHours())

// Format
let date =
    today.getFullYear() + "-" +
    (today.getMonth() + 1) + "-" +
    today.getDate()

console.log(date)

// Specific Date
let christmas = new Date(2024, 11, 25)
console.log(christmas)
// Question 16: Function - Basic Calculator
//Write a function calculate that takes two numbers and an operator (+, -, *, /) as parameters and returns the result. Handle division by zero by returning "Error: Division by zero".

//Answer-No-16
function calculate(num1, num2, op) {

    if (op === "+") {
        return num1 + num2
    }

    if (op === "-") {
        return num1 - num2
    }

    if (op === "*") {
        return num1 * num2
    }

    if (op === "/") {

        if (num2 === 0) {
            return "Error: Division by zero"
        }

        return num1 / num2
    }

    return "Invalid Operator"
}

console.log(calculate(20, 5, "+"));
console.log(calculate(20, 5, "-"));
console.log(calculate(20, 5, "*"));
console.log(calculate(20, 5, "/"));
console.log(calculate(20, 0, "/"));

///Question 17: Function - Local vs Global Variables
//Create a global variable globalCounter = 0. Write a function incrementCounter that declares a local variable with the same name and increments it, while also incrementing the global variable. Show the difference after calling the function twice.

//Answer-No-17

let globalCounter = 0

function incrementCounter() {

    let localCounter = 0

    localCounter++
    globalCounter++

    console.log("Local:", localCounter)
    console.log("Global:", globalCounter)
}

incrementCounter()
incrementCounter()

console.log("Final Global:", globalCounter)

//Question 18: switch Statement - Day of Week
//Write a switch statement that takes a number (0-6) and returns the corresponding day name (0=Sunday, 1=Monday, etc.). Include a default case for invalid numbers.

//Answer-No-18

let day = 3

switch (day) {

    case 0:
        console.log("Sunday")
        break

    case 1:
        console.log("Monday")
        break

    case 2:
        console.log("Tuesday")
        break

    case 3:
        console.log("Wednesday")
        break

    case 4:
        console.log("Thursday")
        break

    case 5:
        console.log("Friday")
        break

    case 6:
        console.log("Saturday")
        break

    default:
        console.log("Invalid Day")
}
//Question 19: while Loop - Countdown
//Write a while loop that starts at 10 and counts down to 1, printing each number. Then print "Blast off!". Also calculate the factorial of 5 using a while loop.

//Answer-No-19

let count = 10

while (count >= 1) {

    console.log(count)
    count--
}

console.log("Blast off!")

let i = 1
let factorial = 1

while (i <= 5) {

    factorial *= i
    i++
}

console.log("Factorial:", factorial)

//Question 20: do...while Loop - User Input Simulation
//Create a do...while loop that simulates asking for a password. Start with enteredPassword = "" and keep "asking" (incrementing a counter) until enteredPassword === "secret123" or 5 attempts are made.

//Answer-No-20

let enteredPassword = ""
let attempts = 0

do {

    attempts++

    if (attempts === 5) {
        enteredPassword = "secret123"
    }

    console.log("Attempt:", attempts)

} while (enteredPassword !== "secret123" && attempts < 5)

console.log("Password Accepted")

//Question 21: Array Methods with for Loop
//Given numbers = [12, 45, 78, 23, 56, 89, 34]:
//Use a for loop to find the maximum value
//Use a for loop to calculate the average
//Create a new array with only numbers greater than 50
//Reverse the array without using reverse() method

//Answer-No-21

let numbers = [12, 45, 78, 23, 56, 89, 34]

// Max
let max = numbers[0]

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i]
    }
}

console.log("Max:", max)

// Average
let sutotal = 0

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i]
}

console.log("Average:", sum / numbers.length)

// > 50
let greater = []

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        greater.push(numbers[i])
    }
}

console.log(greater)

// Reverse
let reverse = []

for (let i = numbers.length - 1; i >= 0; i--) {
    reverse.push(numbers[i])
}

console.log(reverse)

//Question 22: Event Handling Simulation
//Create a function handleClick that:



//Gets a value from an input field with id "username"
//Checks if it's empty and shows an alert if so
//Otherwise, displays "Welcome, [username]!" in a paragraph with id "greeting"
//Resets the input field after greeting

//Answer-N0-22

function handleClick() {

    let username = document.getElementById("username").value

    if (username === "") {
        alert("Enter Username")
    } else {
        document.getElementById("greeting").innerHTML = "Welcome, " + username + "!"
        document.getElementById("username").value = "";

    }
}
    //Question 23: Form Validation Function
    //Write a function validateForm that:

    //Takes email and password as parameters
    //Returns true if email contains "@" and password length ≥ 8
    //Otherwise returns false with specific error messages
    //Test with multiple test cases

    //Answer-N0-23

    function validateForm(email, password) {

        if (!email.includes("@")) {
            return "Invalid Email"
        }

        if (password.length < 8) {
            return "Password must be at least 8 characters"
        }

        return true
    }

    console.log(validateForm("abc@gmail.com", "abc12345"))
    console.log(validateForm("abcgmail.com", "abc12345"))
    console.log(validateForm("abc@gmail.com", "123"))

    //Question 24: Temperature Converter
    //Create a function convertTemperature that:

    //Takes a temperature and a unit ("C" or "F") as parameters
    //Converts Celsius to Fahrenheit: (C × 9/5) + 32
    //Converts Fahrenheit to Celsius: (F - 32) × 5/9
    //Returns the converted value with 1 decimal place

    //Answer-N0-24
    function convertTemperature(temp, unit) {

        if (unit === "C") {
            return ((temp * 9 / 5) + 32).toFixed(1)
        }

        if (unit === "F") {
            return ((temp - 32) * 5 / 9).toFixed(1)
        }

        return "Invalid Unit"
    }

    console.log(convertTemperature(30, "C"))
    console.log(convertTemperature(86, "F"))

    //Question 25: Shopping Cart Array Operations
    //Create an array cart = [] and write these functions:

    //addItem(name, price): Adds item object to cart
    //removeItem(name): Removes item by name
    //calculateTotal(): Returns sum of all item prices
    //applyDiscount(percent): Applies discount to total
    //listItems(): Returns array of just item names */

    //Answer-N0-25

    let cart = []

    // Add
    function addItem(name, price) {
        cart.push({ name, price })
    }

    // Remove
    function removeItem(name) {

        for (let i = 0; i < cart.length; i++) {

            if (cart[i].name === name) {
                cart.splice(i, 1)
                break
            }

        }

    }

    // Total
    function calculateTotal() {

        let total = 0

        for (let i = 0; i < cart.length; i++) {
            total += cart[i].price
        }

        return total

    }

    // Discount
    function applyDiscount(percent) {

        let total = calculateTotal()

        return total - (total * percent / 100)

    }

    // Items
    function listItems() {

        let items = []

        for (let i = 0; i < cart.length; i++) {
            items.push(cart[i].name)
        }

        return items

    }

    // Test
    addItem("Laptop", 1000)
    addItem("Mouse", 50)
    addItem("Keyboard", 100)

    console.log(listItems())
    console.log(calculateTotal())
    console.log(applyDiscount(10))

    removeItem("Mouse")

    console.log(listItems())