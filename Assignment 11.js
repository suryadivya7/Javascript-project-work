//all about functions
//Write a function named greet() that prints: 
// Hello, Welcome to JavaScript! 


// function greet()
// {
//     console.log("Hello, welcome to Javascript ");
// }
// greet();

//Write a function named printName() that prints your name

function printName()
{
    console.log("Suryadivya");
}

printName();

//Write a function named showCourseDetails() that prints: 
// Course: Playwright Automation 
// Language: JavaScript 

let cd={
    course:'Playwright Automation',
    language:'Javascript'

}
function showCourseDetails(coursedetails)
{
    return coursedetails;
}

let details=showCourseDetails(cd);
console.log(details);

//Write a function named printNumbers() that prints numbers from 1 to 10. 

function printNumbers() 
{
for(let i=1;i<=10;i++)
{
    console.log(i);
}
}
printNumbers();

//Write a function named printEvenNumbers() that prints all even numbers between 1 and 20. 
 function printEvenNumbers()
 {
    for(i=1;i<=20;i++)
    {
        if(i%2==0)
        {
            console.log(i);
        }
        
    }
 }

 printEvenNumbers();

 //6. Create a function named greetUser(name) that accepts a name and prints: Hello <name>, Welcome to JavaScript! 
// Example: 
// greetUser("Nishant"); 
// Expected Output: 
// Hello Nishant, Welcome to JavaScript! 

function greetUser(name)
{
   console.log(`Hello ${name}, Welcome to Javascript`); 
}
greetUser("Joshika");


// //Create a function named addNumbers(num1, num2) that accepts two numbers 
// and prints their sum. 
// Example: 
// addNumbers(10, 20); 
// Expected Output: 
// 30 

function addNumbers(num1, num2)
{
    let sum=num1+num2;
    console.log(sum);
}
addNumbers(10,20);

// . Create a function named calculateSquare(number) that accepts a number and prints its square. 
// Example: 
// calculateSquare(5); 
// Expected Output: 
// 25 


function calculateSquare(number)
{
    let square=number*number;
    console.log(square);
}calculateSquare(5);


//9. Create a function named checkEvenOrOdd(number) that accepts a number and prints whether the number is Even or Odd.

function checkEvenOrOdd(number)
{
if(number%2==0)
{
    console.log("Even");
}
else{
    console.log("odd");
}
}checkEvenOrOdd(7);

// 10. Create a function named launchBrowser(browserName) that accepts a browser 
// name and prints: 
// Launching Chrome Browser 
// Test it with different browser names such as: 
// Chrome 
// Firefox 
// Edge 
// Safari 
/**
 * 
 * @param {string} browserName 
 */
function launchBrowser(browserName)
{
    switch (browserName.toLowerCase().trim()) {
        case 'chrome':
            console.log("Launching Chrome Browser ");
            break;
        case 'firefox':
            console.log("Launching Firefox Browser ");
            break;
        case 'edge':
            console.log("Launching Edge Browser ");
            break;
        case 'safari':
            console.log("Launching Safari Browser ");
            break;
    
        default:
            console.log("Browser not supported");
            break;
    }
}launchBrowser('chromium');

//Create a function named getSum(num1, num2) that returns the sum of two numbers. 

function getSum(num1, num2)
{
    let sum=num1+num2;
    return sum;
}
let sum1=getSum(10,20);
console.log(sum1);

//Create a function named getSquare(number) that returns the square of the given number. 

function getSquare(number)
{
    let square=number*number;
    return square;
}
let finalres=getSquare(10);
console.log(finalres);


//13. Create a function named getBrowserName(browser) that returns the browser 
//name in uppercase. 
/**
 * 
 * @param {string} browser 
 */
function getBrowserName(browser)
{
    let word=browser.toUpperCase();
    return word;

}
let final=getBrowserName('chrome');
console.log(final);


// 14. Create a function named getFullName(firstName, lastName) that returns the complete name. 
// Example: 
// console.log(getFullName("Nishant", "Goel")); 
// Expected Output: 
// Nishant Goel 

function getFullName(firstName, lastName) 
{
    let fullName=firstName.concat(lastName);
 return fullName;
}
let finalname=getFullName("Surya","Divya");
console.log(finalname);


// 15. Create a function named findGreatestNumber(num1, num2, num3) that returns 
// the greatest of three numbers. 
// Example: 
// console.log(findGreatestNumber(25, 78, 87)); 
// Expected Output: 
// 87

function findGreatestNumber(num1, num2, num3)
{
    let max=Math.max(num1,num2,num3);
    return max;

}
let finalnum=findGreatestNumber(25,78,87);
console.log(finalnum);

// 16. Convert the following requirement into a function expression: Create a function that accepts two numbers and returns their multiplication. Expected Example: 
// let multiply = function(num1, num2) { 
// // Your code 
// }; 
// console.log(multiply(10, 5)); 
// Expected Output: 
// 50 

let multiply=function(n1,n2)
{
let mul=n1*n2;
return mul;
}
let finalmul=multiply(10,5);
console.log(finalmul);

// 17. Create a function expression named checkPositiveOrNegative that accepts 
// a number and prints whether it is: 
// Positive 
// Negative 
// or Zero 
 let checkPositiveOrNegative =function(num)
 {
    if(num<0)
    {
        console.log(` number : ${num} is negative`);
    }
    else if(num>0)
    {
     console.log(`number : ${num} is positive`);   
    }
    else{
        console.log(`number is zero`);
    }
return num; 
}
checkPositiveOrNegative(0);

//18. Create a function expression named getMessage that returns: Welcome to JavaScript Functions 

let getMessage=function(msg)
{
return msg;
}
let finalmsg=getMessage("Welcome to Javascript Functions");
console.log(finalmsg);

// 19. What will happen if you try to call a function expression before it is initialized? 
// Try the following code and observe the result: 
// console.log(addNumbers(10, 20));
// let addNumbers = function(a, b) { 
// return a + b; 
// }; //Identifier 'addNumbers' has already been declared

// 20. Convert the following normal function into an arrow function: 
// function add(a, b) { 
// return a + b; 
// } 
// Call the function with different values. 

let add=(a,b)=> a+b;

let addition=add(10,20);
console.log(addition);

//21. Create an arrow function named getSquare that returns the square of a given number. 

let square=(num)=> num*num;

let finalval=square(0);
console.log(finalval);

// 22. Create an arrow function named isEven that accepts a number and returns: 
// true -> if the number is even 
// false -> if the number is odd 

let isEven=(num)=>
{

if(num%2==0)
{
    return true;
}
else{
    return false;
}

}
let num=isEven(7);

console.log(num);

//23. Create an arrow function named getFullName that accepts firstName and lastName and returns the complete name. 


let getFullName1=(firstName,lastName)=>
{
let fname=firstName.concat(lastName);
return fname;
}
let finalname1=getFullName1("Surya","divya");
console.log(finalname1);

// 24. Write an arrow function that accepts a string and returns the same string in uppercase. 
// Example: 
// console.log(convertToUpperCase("javascript")); 
// Expected Output:
// JAVASCRIPT 

let str=(name)=>
{
    let fstr=name.toUpperCase();
return fstr;
}
let ffstr=str("Javascript");
console.log(ffstr);

// 25. Create a function named greetUser(name = "Guest") that prints: Hello <name> 
// Call it in the following ways: 
// greetUser("Nishant"); 
// greetUser(); 
// Expected Output: 
// Hello Nishant 
// Hello Guest 

function greetUsers(name="Guest")
    {
console.log(`Hello ${name}`);
    }
    greetUsers("Surya");
    greetUsers();
// 26. Create a function named launchBrowser(browser = "Chrome") that prints: Launching <browser> Browser 
// Test the function with and without passing a browser name. 

function launchBrowser(browser = "Chrome")
{
    console.log(`Launching ${browser} Browser`);
}
launchBrowser("Firefox");
launchBrowser();

// 27. Create a function named calculateInterest(principal, rate = 10) that calculates and returns simple interest. 
// Formula: 
// (principal * rate) / 100 
// Call the function with: 
// - Both principal and rate 
// - Only principal

function calculateInterest(principal, rate = 10)
{
    let interest=(principal*rate)/100;
   console.log(interest);
}

calculateInterest(1000,14);
calculateInterest(1000);

// 28. Create a function named processUser(name, callback). The function should first print: 
// Processing user: <name> 
// Then execute the callback. 
// Example: 
// processUser("Nishant", function() { 
// console.log("User processed successfully"); 
// }); 


// function processUser(name, callback)
// {
//     console.log(`Processing user ${name}`);
//     callback();
// }
// function sample()
// {
//     console.log("sample function executed using callback");
// }
// processUser("Divya",sample);

//anoher way we can execute inplace of callback place function body directly

function processUser(name,callback)
{
    console.log(`Processing user ${name}`);
    callback();
    
}
processUser("Surya",function()
{
    console.log("Instead of creating new function");
})

// 29. Create a function named calculate(num1, num2, operation). Pass another function as a callback to perform an operation. Test it for: 
// Addition 
// Subtraction 
// Multiplication 
// Example concept: 
// calculate(10, 5, additionFunction); 


let sum=(num1,num2)=> num1+num2;
let sub=(num1,num2)=> num1-num2;
let mul=(num1,num2)=> num1*num2;

function calculate(num1,num2,functionName)
{
let res=functionName(num1,num2);
return res;
} 
let results=calculate(12,3,sum);
console.log(results);

// 30. Create a function named greet(name, callback). 
// The function should print: 
// Hello <name>
// After that, execute the callback which prints: 
// Welcome to NLTECH Trainings 

function greet(name,callback)
{
    console.log(`hello ${name}`);
    console.log(typeof callback);
    callback();
}
function sample()
{
    console.log("Welcome to NLTECH Trainings");
}

greet('Joshika',sample);


// Create two functions: 
// function loginUser(callback) 
// function openDashboard() 
// The loginUser() function should print: 
// User Logged In Successfully 
// Then call the callback so that openDashboard() prints: 
// Dashboard Opened Successfully 
// Call them using a callback. 


function loginUser(callback) 
{
console.log("User Logged In Successfully");
callback();
}
function openDashboard()
{
console.log("Dashboard Opened Successfully");
}
loginUser(openDashboard);

// 32.Create the following flow using callbacks: 
// Start Test 
// ↓ 
// Launch Browser 
// ↓ 
// Login to Application 
// ↓ 
// Run Test Cases 
// ↓ 
// Close Browser 
// Create separate functions for every step and ensure the next step executes only after the previous step completes. 

function start(callback)
{
    console.log("Start test");
    callback();
}
function launch(callback)
{
    console.log("Launch browser");
    callback();
}
function Login(callback)
{
    console.log("Login to Application");
    callback();
}
function run(callback)
{
console.log("Run tetscases");
callback();
}
function close()
{
    console.log("Close browser");
}


start(()=>
{
    launch(()=>
    {
        Login(()=>
        {
            run(()=>
            {
                close();
            });
        });
    });
})

// 33. Create a function named downloadFile(callback). 
// Use setTimeout() to simulate a 2-second file download. 
// After 2 seconds, print: 
// File Downloaded Successfully 
// Then execute the callback. 
// The callback should print: 
// Processing Downloaded File 


function downloadFile(callback)
{
    setTimeout(()=>
    {
        console.log("file downloaded successfully");
        callback();
    },2000);
}

function processFile()
{
    console.log("Procesing downlaoded file");
}

downloadFile(()=>
{
    processFile();
})

// 34. Create the following asynchronous flow using setTimeout() and callbacks: 
// Order Placed 
// ↓ 
// Food Prepared 
// ↓ 
// Food Picked Up 
// ↓ 
// Food Delivered 
// ↓ 
// Payment Successful 
// Use different timeout values for each operation. 
// Make sure the output always comes in the correct sequence. 

// function placeOrder(callback) 
// {
//     setTimeout(()=>
//     {
//         console.log("Order placed successfully");
//         callback();
//     },2000);
// }

// function prepareFood(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Food preparation is done");
//         callback();
//     },7000);
// }

// function pickupFood(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Food pickedup");
//         callback();
//     },3000);
// }

// function deliverfood(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Food delivered successfully");
//         callback();

//     },2000);
// }

// function payment()
// {
//     console.log("Payment successfull");

// }

// placeOrder(
//     ()=>
//     {
//       prepareFood(()=>
//     {
//         pickupFood(()=>
//         {
//             deliverfood(()=>
//             {
//                  payment();

//             });
//         });        
//     });    
//     }
// );

//35. What is the output order of the following program? 

console.log("Start"); 
setTimeout(() => { 
console.log("Inside setTimeout"); 
}, 0);
console.log("End"); 

// 36. Write the following sequence using nested callbacks: 
// Register User 
// ↓ 
// Login User 
// ↓ 
// Open Dashboard 
// ↓ 
// Run Tests 
// ↓ 
// Logout User 
// Use setTimeout() to simulate asynchronous operations. 

function register(callback)
{
    setTimeout(()=>
    {
        console.log("User registered successfully");
    callback();
    },2000);
}


function login(callback)
{
    setTimeout(()=>
    {
        console.log("User logged in sucessfully");
        callback();
    },1000);
}

function dashboard(callback)
{
    setTimeout(()=>
    {
        console.log("user opened dashboard");
        callback();
    },3000);
}

function run(callback)
{
    setTimeout(()=>
    {
    console.log("Run the tests");
    callback();
    },6000);
    
}

function logout()
{
    console.log("user logged out successfully");
}


register(()=>
{
    login(()=>
    {
        dashboard(()=>
        {
           run(()=>
        {
            logout();
        })
        })
    })
})


//39. What will be the output? 
function greet() { 
console.log("Hello"); 
} 
greet(); //Hello


