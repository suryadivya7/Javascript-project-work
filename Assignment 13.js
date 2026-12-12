// //Assignment 1: Basic Promise Creation 

// let weatherPromise= new Promise((resolve,reject)=>
// {
//     console.log("Checking weather..." );
//     let IsSunny=false;
//     if(IsSunny)
//     {
//         resolve("Perfect weather for a picnic!" );
//     }
//     else 
//     {
//         reject("Better stay indoors today" );

//     }
// })

// weatherPromise.then((result)=>
// {
//     console.log(result);
// }).catch((error)=>
// {
//     console.log(error);
// })

// //Assignment 2: Always Resolving Promise

// let greeting =new Promise((resolve,reject)=>
// {
// resolve("Hello, JavaScript learner!" );
// }
// )

// greeting.then((result)=>
// {
//     console.log(result);
// })

// //Assignment 3: Always Rejecting Promise 

// let errorPromise=new Promise((resolve,reject)=>
// {
//     reject("Connection timeout error");
// })

// errorPromise.catch((errormsg)=>
// {
//     console.log(errormsg);
// })

// //Assignment 4: Using Finally Block 

// let taskPromise=new Promise((resolve,reject)=>
// {
//     let taskCompleted=false;
//     if(taskCompleted)
//     {
//         resolve("Task completed successfully!" );
//     }
//     else
//     {
//         reject("Task failed!" );
//     }
// })

// taskPromise.then((result)=>
// {
//     console.log(result);
// }).catch((fail)=>
// {
//     console.log(fail);
// }).finally(()=>
// {
//     console.log("cleaing up resources");
// })

// //Assignment 5: Promise Chaining 

// function addTenAfter1Second (number)
// {
//     return new Promise((resolve,reject)=>
//     {
//         setTimeout(()=>
//         {
//             resolve(number+10);
            
//         },1000)
//     })
// }

// addTenAfter1Second(5).then((result)=>
// {
//     console.log(result);
//     return addTenAfter1Second(result);
// }).then((result)=>
// {
//     console.log(result);
//     return addTenAfter1Second(result);
// }).then((result)=>
// {
//     console.log(result);
    
// })

// //Promise.all() - Success Case 
//  let promise1=new Promise((resolve,reject)=>
// {
//     resolve("Data from API 1" );
// })

// let promise2=new Promise((resolve,reject)=>
// {
//     resolve("Data from API 2" );
// })

// let promise3=new Promise((resolve,reject)=>
// {
//     resolve("Data from API 3" );
// }
// )

// Promise.all([promise1,promise2,promise3]).then((results)=>
// {
//     console.log(results);
// }).catch((error)=>
// {
//     console.log(error);
// })

// //Assignment 7: Promise.all() - Failure Case 

// let pms1=new Promise((resolve,reject)=>
// {
// resolve("Service 1 online" );
// }
// )

// let pms2=new Promise((resolve,reject)=>
// {
//     reject("Service 2 is down" );
// })

// let pms3=new Promise((resolve,reject)=>
// {
//     resolve("Service 3 online" );
// })

// Promise.all([pms1,pms2,pms3]).then((results)=>
// {
//     console.log(results);
// }).catch((error)=>
// {
//     console.log(error);
// })


// //Assignment 8: Promise.race() 

// let fastPromise=new Promise((resolve,reject)=>
// {
//     setTimeout(()=>
//     {
//         resolve("Fast service responded!");
//     },1000)
// })

// let mediumPromise=new Promise((resolve,reject)=>
// {
//     setTimeout(()=>{
//         resolve("Medium service responded!" )
//     },2000)
    
// })

// let slowPromise=new Promise((resolve,reject)=>
// {
//     setTimeout(()=>
//     {
//         resolve("Slow service responded!")
//     },3000)
// })

// Promise.race([fastPromise,mediumPromise,slowPromise]).then((result)=>
// {
//     console.log(result);
// })


// //Assignment 9: Real-world Scenario - File Processing 


// function readFile(filename)
// { 
// return new Promise((resolve) =>
// { 
// setTimeout(() => { 
//     resolve(`Content of ${filename}`);
// }, 1000); 
// }); 

// } 
// function processFile(content) {

// return new Promise((resolve) => 
// {
// setTimeout(() => { 
// resolve(`Processed ${content}`); 
// }, 1000); 
// }); 

// } 

// function saveFile (processedContent) 
// { 
// return new Promise((resolve) =>
// { 
// setTimeout(() =>
//     { 

// resolve(`Saved ${processedContent}`); 
// }, 1000);

// });  
// } 
// // Chain the file operations 

// readFile('data.txt') 
// .then(content => { 
// console.log('File read:', content); 
// return processFile(content); 
// }) 
// .then(processedContent => { 
// console.log('File processed:', processedContent); 
// return saveFile(processedContent); 
// }) 
// .then(result => { 
// console.log('File saved:', result); 
// console.log('File processing complete!');
// })  
// .catch(error => { 
// console.log('Error in file processing:', error); 
// }); 

//Assignment 10: Multiple File Downloads with Promise.all()

function downloadFile(filename,delay)
{
    return new Promise((resolve)=>
    {
        setTimeout(()=>
    {
        resolve(`Downlaoded ${filename}`);
    },delay)
    })
}

let download1=downloadFile("image1.jpg" ,2000);
let download2=downloadFile("document.pdf",1000);
let download3=downloadFile("video.mp4",3000);

console.log("Starting download....");


Promise.all([download1,download2,download3])
.then((result)=>
{
        result.forEach(result=>console.log(result));
console.log("All downloads completed");

}).catch((error)=>
{
    console.log("Download failed :"+error);
})

//Bonus Challenge: Error Handling with Retry Logic 

function unreliableAPI()
{
return new Promise(resolve,reject)
{
resolve("API SUCCESS");
}
}
