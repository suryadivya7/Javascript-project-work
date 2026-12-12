// //39. What will be the output? 
// function greet() { 
// console.log("Hello"); 
// } 
// greet(); //Hello

// //40. What will be the output? 
// function add(a, b) { 
// return a + b; 
// } 
// console.log(add(10, 20)); //30


// //41. What will be the output? 
// function test(callback) { 
// console.log("Step 1"); 
// callback(); 
// } 
// test(() => { 
// console.log("Step 2"); 
// }); //step 1 step 2

// //42. What will be the output?
// const greet1 = (name) => { 
// return "Hello " + name; 
// }; 
// console.log(greet1("Nishant"));//Hello Nishant


// //43. What will be the output? 
// function execute(callback) { 
// console.log("Before callback"); 
// callback(); 
// console.log("After Callback"); 
// } 
// execute(() => { 
// console.log("Inside Callback"); 
// });//Before, After, Inside

// //44. What will be the output? 
// function getData(callback) { 
// setTimeout(() => { 
// console.log("Data Received"); 
// callback(); 
// }, 1000); 
// } 
// console.log("Start"); 
// getData(() => { 
// console.log("Callback Executed"); 
// }); 
// console.log("End"); //start,end,Data Received,Callback Executed

//45. Create a function named launchApplication(url) that accepts an application URL and prints: 
//Launching Application: <url> 

// function launchApplication(url)
// {
//     console.log(`Launching application: ${url}`);
// }

// launchApplication("www.google.com");

//46. Create a function named login(username, password) that returns true if: 
// username = "admin" 
// password = "admin123" 
// Otherwise, return false. 

// function login(username,password)
// {
//     if(username=="admin" & password=="admin123")
//     {
//       return true;
//     }
//     else
//     {
//         return false;
//     }
    
// }
// let op=login("admisn","admin123");
// console.log(op);

// 47. Create a function named runTest(browser, callback). 
// It should print: 
// Launching <browser> 
// Running Test Cases 
// Then execute the callback which prints: 
// Closing <browser> 

// function runTest(browser, callback)
// {
//     console.log(`launching ${browser}`);
//     console.log("running test cases");
//     callback(browser);
// }
// // function close(browser)
// // {
// //     console.log(`closing browser ${browser}`);
// // }
// runTest("Chrome",(browser)=>
// {
//     console.log(`closing ${browser}`);
// })


// 48. Create an asynchronous callback flow for a test automation scenario: 
// Launch Browser 
// ↓ 
// Navigate to Application 
// ↓ 
// Login 
// ↓ 
// Run Test Cases 
// ↓ 
// Capture Screenshot 
// ↓ 
// Close Browser
// Use setTimeout() and callbacks to maintain the correct sequence. 

// function launchBrowser(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Launch browser");
//         callback();

//     },3000);

// }

// function navigate(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Navigate to application");
//         callback();
//     },5000);
// }

// function login(callback)
// {
//     setTimeout(()=>
//     {
//         console.log(" Login");
//         callback();
//     },2000);
// }
// function run(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Running Testcases");
//         callback();
//     },1000);
// }

// function capture(callback)
// {
//     setTimeout(()=>
//     {
//         console.log("Capture screenshots");
//         callback();
//     },1000);
// }

// function close()
// {
//     console.log("Close browser");
// }

// launchBrowser(()=>
// {
//     navigate(()=>
//     {
//         login(()=>
//         {
//             run(()=>
//             {
//                 capture(()=>
//                 {
//                     close();
//                 })
//             })
//         })
//     })
// })




//49. Create a function named retryTest(callback, retryCount). 
// The function should execute the callback based on the number of retry attempts. 
// For example: 
// retryTest(runTest, 3); 
// Try to design the logic so that the test execution function can be retried up to the specified number of times. 

function retryTest(callback, retryCount)
{
    console.log(`retry needs to be done ${retryCount} times`);
    callback(retryCount);
}


retryTest((retryCount)=>
{
    for(let i=1;i<=retryCount;i++)
    {
        console.log(`retry ${i}`);
    }
},3)

// 50. Create a callback-based utility function named validateTestData(data, callback). 
// The function should: 
// - Check whether data is not null 
// - Check whether data is not empty 
// - If valid, execute the callback 
// - If invalid, print an appropriate error message 

function validateTestData(data, callback)
{
    if(data!= null & data != " ")
    {
        callback();
    }
    else{
        console.log("Please enter valid data to proceed");
    }
    
}

validateTestData("text",()=>
{
    console.log("Testdata entered was valid")
});
