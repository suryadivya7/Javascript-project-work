// //JAVASCRIPT PRACTICE ASSIGNMENT 2 for ASYNC AND AWAIT 

// //SECTION 1 – BASIC UNDERSTANDING 
// //Q1. Understanding async 

// async function sayHello()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//     {
//         resolve("Hello JavaScript");
//     },1000);

//     })
    
// }

// sayHello().then((res)=>
// {
// console.log(res);

// })


// //Q2. Understanding await 

// let prms= new Promise((resolve,reject)=>
// {
//     setTimeout(()=>
//     {
//           resolve("Promise resolved");
//     },2000)
  
// })

// async function wait()
// {
//     let res=await prms;
//     console.log(res);
// }wait();

// //Q3. Async Function Return Value 

// async function getNumber()
// {
//     return 100;
// }

// getNumber().then(res=>
// {
//  console.log(res);
// }
   
// )

// //Q4. Promise with async/await 

// let data=new Promise((resolve,reject)=>
// {
//     setTimeout(()=>
//     {
//         resolve("Data received successfully" );
//     },3000)
// })

// async function promisewait()
// {
//     let info=await data;
//     console.log(info);
// }
// promisewait();


// //Q5. Understanding Delay 

// function Delay(ms)
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve(`${ms} seconds completed`);
//         },ms)
//     })
// }

// async function delaytest()
// {
//     let delay=await Delay(2000);
//     console.log(delay);
// }
// delaytest();

// //SECTION 2 – ASYNC/AWAIT WITH MULTIPLE PROMISES

// function loginUser()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("User loggedin");
//         },2000)
//     })
// }

// function getUserProfile()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Use profile recieved");
//         },1000)
//     })
// }

// function getUserOrders()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("User orders recieved");
//         },2000)
//     })
// }

// async function users()
// {
//     let login=await loginUser();
//     console.log(login);
//     let profile=await getUserProfile();
//     console.log(profile);
//     let orders=await getUserOrders();
//     console.log(orders);

// }users();

// //Q7. Sequential Execution 

// function task1()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Task1 completed");
//         },2000)
//     })
// }


// function task2()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Task2 completed successfully");
//         },3000)
//     })
// }

// function task3()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Task 3 completed successfully");
//         },1000)
//     })
// }

// async function time()
// {
//     const starttime=Date.now();
//     let t1=await task1();
//     console.log(t1);
//     let t2=await task2();
//     console.log(t2);
//     let t3=await task3();
//     console.log(t3);
//     const endtime=Date.now();
//     const ftime=endtime-starttime;
//     console.log("Approx time taken is :"+ ftime);
// }time();

// //Q8. Return Values From Async Functions 

// function getUserName()
// {
//     return new Promise((resolve)=>
//     {
//         resolve("Suryadivya");
//     })
// }

// async function name()
// {
//     let username=await getUserName();
//     console.log(username);
// }name();

//SECTION 3 – ERROR HANDLING 
//Q9. Promise Rejection 

// function getdata()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             reject("Unable to fetch data");
//         },2000);
        
//     })
// }

// async function data1()
// {
//     try{
//         console.log("Trying to get the data");
//         let info=await getdata();
//         console.log(info);
//     }
//     catch(error)
//     {
//         console.log(error);
//     }
// finally{
//     console.log("Finally block");
// }
// }data1();

//Q10. Handle Success and Failure 

// function fetchData(success)
// {
//     return new Promise((resolve,reject)=>
//     {
//         if(success)
//         {
//             resolve("Data fetched successfully" );
//         }
//         else{
//             reject("Data fetching failed" );
//         }
//     })
    
// }

// async function fetch()
// {
//     try{
//         let data=await fetchData(false);
//         console.log(data);
//     }
//     catch(error)
//     {
//         console.log(error);
//     }
    
// }fetch();

//Q11. Finally Block 

// function getFileOperation()
// {                 
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//              let isopened=false;
//         if(isopened)
//         {
//             resolve("Operation started ");
//         }
//         else{
//             reject("Operation failed ");
//         }
//         },1000)
       
//     })

// }
// async function file()
// {
//     try{
//         let foperation=await getFileOperation();
//         console.log(foperation);
//     }
//     catch(error)
//     {
//         console.log(error);
//     }
//     finally{
//         console.log("Operation finished ");
//     }
// }file();

//SECTION 4 – REAL-WORLD SCENARIOS 
//Q12. User Login Simulation 

// function login()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Login successful" );
//         },1000)
//     })
// }

// function getProfile() 
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Profile loaded" )
//         },2000)
//     })
// }


// function getDashboard() 
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Dashboard loaded" );
//         },3000)
//     })
// }

// async function userdetails()
// {
//     let log=await login();
//     console.log(log);
//     let profile=await getProfile();
//     console.log(profile);
//     let dashboard=await getDashboard();
//     console.log(dashboard);
// }userdetails();

//Q13. E-Commerce Order Flow 

// function createOrder()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Order created ");
//         },1000)
//     })
// }
// function processPayment()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Payment successful");
//         },2000)
//     })
// }

// function shipOrder()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Order shipped");
//         },5000)
//     })
// }

// async function ecommerce()
// {
//     let order=await createOrder();
//     console.log(order);
//     let payment=await processPayment();
//     console.log(payment);
//     let shipping=await shipOrder();
//     console.log(shipping);
// }ecommerce();

//Q14. Payment Failure 


// function createOrder()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Order created ");
//         },1000)
//     })
// }
// function processPayment()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             let ispaymentsuccess=false;
//             if(ispaymentsuccess)
//             {
//                  resolve("Payment successful");
//             }
//             else{
//                 reject("Payment failed");
//             }
//         },2000)
//     })
// }

// function shipOrder()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Order shipped");
//         },5000)
//     })
// }

// async function ecommerce()
// {
//     let order=await createOrder();
//     console.log(order);
//     try{
//           let payment=await processPayment();
//     console.log(payment);
//     let shipping=await shipOrder();
//     console.log(shipping);
//     }
//     catch(error)
//     {
//         console.log(error);
//         console.log("Order process stopped ");
//     }
  
// }ecommerce();

// //Q15. Employee Data 

// function getEmployee()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve(
//             {
//                 id: 101,
//                 name: "divya",
//                 department: "IT",
//                 salary: 75000
//             }
//         )
//         },3000)
       
//     })
// }

// async function employeedata()
// {
//     let empdata=await getEmployee();
//     console.log(empdata);
// }
// employeedata();

//SECTION 5 – PARALLEL EXECUTION 
//parallel execution means-promise. all function execution starts same time.
//sequential means one after another.wait for every fucntion to be completed before another one starts

//Q16. Promise.all() 

// function getUsers()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Retreieving user details");
//         },1000)
//     })
// }

// function getProducts()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("REtrieving product details");
//         },2000)
//     }
//     )
// }

// function getOrders()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("retrieving order details");
//         },3000)
//     })
// }

// Promise.all([getUsers(),getProducts(),getOrders()]).then((results)=>
// {
//     console.log(results);
// })

//Q17. Sequential vs Parallel Execution 

// function task1()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Task1 completed")
//         },3000)
//     })
// }

// function task2()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Task2 completed");
//         },2000)
//     })
// }

// function task3()
// {
//     return new Promise((resolve)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Task3 completed");
//         },1000)
//     })
// }

// // async function tasks()
// // {
// //     console.time();

// //     let t1=await task1();
// //     console.log(t1);
// //     let t2=await task2();
// //     console.log(t2);
// //     let t3=await task3();
// //     console.log(t3);

// //     console.timeEnd();
   
// // }tasks();

//  let starttime=Date.now();

// Promise.all([task1(),task2(),task3()]).then(res=>
// {
//     console.log(res);
//     let endtime=Date.now();
// let ftime=endtime-starttime;

// console.log(ftime);
// }
// )

//Q18. Predict the Output 

// console.log("Start"); 
// async function test() { 
// console.log("Inside Async"); 
// await Promise.resolve(); 
// console.log("After Await");
// } 
// test(); 
// console.log("End"); //Start
// Inside Async
// End
// After Await

//Q19. Predict the Output 
// console.log("A"); 
// async function test() { 
// console.log("B"); 
// await new Promise(resolve => 
//     setTimeout(resolve, 1000)); 
//     console.log("C"); 
// } 
// test(); 
// console.log("D"); 

// async function test() { 
// return "Hello"; 
// } 
// console.log(test()); 

//Q24. API Status Code Handling 

// function APIstatuscodes()
// {
//     return new Promise((resolve,reject)=>
//     {

//         let responseok=false;
//         if(responseok)
//         {
//             resolve({
//                  id: 1011,
//                 name: "Suryadivya",
//                 age: 32
//             }
//                )
//         }
//         else
//         {
//             reject("Error in retrieving the details");
//         }
//     })
// }

// async function statuscodes()
// {
//     try{
//         let codes=await APIstatuscodes()
//     console.log(codes);
//     }
//     catch(error)
//     {
//         console.log(error);
//     }
    

// }statuscodes();

//SECTION 7 – ADVANCED CHALLENGE 
//Q25. Complete E-Commerce Workflow 

// function loginUser() 
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//     {
//         resolve("Login user");
//     },2000)
//     })
    
// }

// function getProducts()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Get Products");
//         },3000)
//     })
// }

// function creatCart()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Cart added");
//             //reject("Cart not added");
//         },1000)
//     })

// }

// function processPayment()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Process payment");
//         },2000)


//     })
// }

// function placeOrder()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve("Placeorder");
//         })
//     })
// }

// async function ecommerce()
// {
//     try{
//         let loguser=await loginUser()
//     console.log(loguser);
//     let products=await getProducts()
//     console.log(products);
//     let cart=await creatCart()
//     console.log(cart);
//     let payment=await processPayment()
//     console.log(payment);
//     let order=await placeOrder()
//     console.log(order);
//     }
//     catch(error)
//     {
//         console.log("Process terminated");
//         console.log(error);
//         console.log("Donot place the order");

//     }
    

// }ecommerce();

//Q26. Parallel Product Data 

// function getProducts()
// {
// return new Promise((resolve, reject)=>
// {
//     setTimeout(()=>
//     {
//         resolve(["Laptop","Ipad","mouse"]);
//     },2000)
// })
// }

// function getCategories()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//               resolve(["Clothes","electronics","grocery"]);
//         },2000)
      
//     })
// }

// function getReviews()
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve([3,4,5]);
//         },3000)
//     })
// }

// async function getData()
// {
//     try{
//         const[products,categories,reviews]=await Promise.all([getProducts(),getCategories(),getReviews()]);
//         console.log("No.of products :"+ products.length);
//         console.log("No.of categories :"+ categories.length);
//         console.log("No.of reviews :"+ reviews.length);
        
//         }
//         catch(error)
//         {
//             console.log("Unable to access the API : "+error);
//         }

// }getData();


//Q27. Retry Mechanism 

// function fetchWithRetry(url, retries) 
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             let apicall=false;
//             if(apicall)
//             {
//                 resolve({
//                     id: 101,
//                     name: "divya",
//                     age: 32,
//                     salary: 95000
//                 })
//             }
//             else
//             {
//                 reject("API call failed")
//             }
//         },3000)
//     })
// }
    
//     async function retry()
//     {
//         let retries=3;
//         while(retries>0)
//         {
//              try{
//               let data=await fetchWithRetry("www.google.com",3);
//         console.log(data);
//         break;
//         }
//         catch(error){
//             console.log(`${retries} attempt: `+error);
//             retries--;
//               }
        
            
//         }

//     }retry();

    //Q28. Timeout Mechanism 

    // function fetchWithTimeout(url, timeout) 
    // {
    //    const apicall= new Promise((resolve,reject)=>
    //     {
    //         setTimeout(()=>
    //         {
    //                 resolve({
    //                     id:101,
    //                     name: "Divya",
    //                     age: 32,
    //                     salary: 78000
    //                 })
    //         },2000)
                
    //     })
    //     const time=new Promise ((resolve,reject)=>
    //     {
    //         setTimeout(()=>
    //         {
    //             reject("TIme take more then sepcified time");
    //         },timeout)

    //     })
    //     return Promise.race([apicall,time]);
    // }
    

    // async function response()
    // {

    //     try{
    //          let api=await fetchWithTimeout("www.google.com", 1000)
    //          //let endtime=Date.now();

    //     console.log(api);

    //     }
    //     catch(error)
    //     {
    //         console.log(error);
    //     }
       
    // }response();
//Q29. Complete API Automation Scenario 

function loginApi()
{
return new Promise((resolve,reject)=>
{
    setTimeout(()=>
    {
        resolve({
            token : "abc12345"
        })
    },1000)
})
}

function getuserApi(token)
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            resolve(
                {
                    id: 101,
                    user: "Surya"
                }
            )
        },2000)
    })

}

function getProductsApi(userid)
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            resolve([
                {
                    pid: 111,
                    product: "Laptop"
                },
                {
                    pid:222,
                    product: "iphone"
                }
            ])
        },2000)
    })
}

function createOrderApi(userid,productid))
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            resolve({
                Oid: 456
            })
        },3000)
    })
}

function verifyOderApi(orderid)
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            resolve({
                orderid: orderid,
                status: "Success"
            })
        })
    })
}

async function automateApiCalls()
{
    let token=await loginApi();
    console.log(token);

    

}