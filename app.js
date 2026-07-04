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
let firstname="alex"
let lastname="SMITH"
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

if (temperature > 30) 
   { console.log("Hot day")} 

else if (temperature >= 20 && temperature <= 30) 
   {console.log("Pleasant day")} 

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

