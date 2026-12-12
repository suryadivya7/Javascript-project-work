//JavaScript Template Literals Assignment 

//scenario:
//q1
let message = 'Hello World'; 
console.log(message); //Hello world

//q2

let poem = `Roses are red 
Violets are blue 
JavaScript is fun 
And so are you`; 
console.log(poem); //Roses are red 
//Violets are blue 
//JavaScript is fun 
//And so are you

//q3

let info = `This is line 1 
This is line 2 
This is line 3`; 
console.log(info); //This is line 1 
//This is line 2 
//This is line 3


//scenario
//q1
let quote1 = 'He said, "I\'m learning JavaScript"'; 
let quote2 = "She replied, \"That's great!\""; 
console.log(quote1); //He said, "I'm learning JavaScript
console.log(quote2); //She replied, "That's great!

//q2
let quote3 = `He said, "I'm learning JavaScript" `; 
let quote4 = `She replied, "That's great!"`; 
console.log(quote3); //He said, "I'm learning JavaScript"
console.log(quote4); //She replied, "That's great!"

//q3
let path1 = 'C:\\Users\\Documents\\file.txt'; 
let path2 = `C:\Users\Documents\file.txt`; 
console.log(path1); //C:\Users\Documents\file.txt
console.log(path2); //C:UsersDocumentsfile.txt

//scenario 4

//q1
let username = 'Alice'; 
let score= 95; 
console.log('User: ' + username + ', Score: ' + score); //user: Alice, score: 95
console.log(`User: ${username}, Score: ${score}`); //user: Alice, Score: 95

//q2
let product = 'Laptop'; 
let price = 1200; 
console.log(`The ${product} costs $${price}`); //The Laptop costs $1200


//q3
let firstName = 'John'; 
let lastName = 'Doe'; 
console.log(`Full Name: ${firstName} ${lastName}`); // Full Name: John Doe

//scenario 4:
//q1
let x = 15; 
let y = 25; 
console.log(`The sum of ${x} and ${y} is ${x + y}`); //The sum of 15 and 25 is 40

//q2
let length = 10; 
let width = 5; 
console.log(`Area: ${length * width}`); //Area: 50
console.log(`Perimeter: ${2* (length + width)}`);// Perimeter: 30 

//q3

let num1 = 50; 
let num2 = 30; 
console.log(`${num1} + ${num2} = ${num1 + num2}`); //50+30=80
console.log(`${num1} - ${num2} = ${num1 - num2}`); //50-30=20

//scenario 5:
//q1
let item = 'Book'; 
let quantity = 3; 
let unitPrice = 25; 
console.log(`Item: ${item} 
Quantity: ${quantity} 
Unit Price: $${unitPrice} 
Total: $${quantity * unitPrice}`); //Item: Book
//Quantity: 3
//unit price: $25
//Total: $75

//q2
let name = 'Sarah'; 
let age = 28; 
let city = 'New York'; 
console.log(`Hello, my name is ${name}. 
I am ${age} years old. 
I live in ${city}.`); // Hello, my name is Sarah.
//I am 28 years old.
//I live in New York.


//q3
let a = 8; 
let b = 12; 
let c = 20; 
console.log(`Numbers: ${a}, ${b}, ${c}`); //Numbers: 8,12,20
console.log(`Average: ${(a + b + c) / 3}`); //Average: 13.333333333333334

//scenario 6:
//q1
let courseName = 'JavaScript'; 
let duration=40; 
let instructor = 'Naveen'; 
// Traditional concatenation 
console.log('Course: ' + courseName + ', Duration: ' + duration + ' hours, Instructor: ' + instructor); 
//Course: JvaScript, Duration: 40 hours, instructor: Naveen
// Template literals 
console.log(`Course: ${courseName}, Duration: ${duration} hours, Instructor: ${instructor}`); 

//q2
let browserName = 'Chrome'; 
let version = 91; 
console.log(`Browser: ${browserName} ${version}`); //Browser: Chome 91
console.log('Browser: ' + browserName + ' ' + version); //Browser: Chrome 91

//scenario 7:
//q1
let isLoggedIn = false; 
let username1 = 'testuser'; 
console.log(`Status: ${isLoggedIn? `Welcome ${username1}`: 'Please login'}`); 


//q2
let temperature = 25; 
console.log(`Weather: ${temperature > 30? 'Hot': temperature > 20? 'Warm': 'Cold'}`); 
console.log(`Temperature: ${temperature}°C`); 

//scenario 8
//q1
let testName = 'Login Test'; 
let status = 'Pass'; 
let executionTime = 2.5; 
console.log(`Test: ${testName} 
Status: ${status} 
Execution Time: ${executionTime} seconds`); //Test: Login Test
//Status: Pass
//Execution Time: 2.5 seconds


//q2
let baseUrl = 'https://example.com'; 
let endpoint = '/api/users'; 
let userld = 123; 
console.log(`Full URL: ${baseUrl}${endpoint}/${userld}`); //Full URL: https://example.com/api/users/123


