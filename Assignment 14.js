function fetchWeatherData()
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            let weatherAvailable = true;
            if(weatherAvailable)
            {
                resolve("weather is cool");
            }
            else
            {
                reject("Too sunny");
            }
        },2000)
    })
}

// fetchWeatherData().then((weather)=>
// {
//     console.log(weather);
// }).catch((error)=>
// {
//     console.log(error);
// })

//using async and await

async function getWeatherInfo()
{
    try{
        console.log("Fetching weather consdition");
        let report=await fetchWeatherData();
        console.log(report);
        console.log("Retrieved weather information");
    }
    catch(error)
    {
        console.log("Failed to get weather report: " + error);

    }

}getWeatherInfo();

//Assignment 2: Sequential API Calls with Async/Await 

function getUserId(username)
{
return new Promise((resolve,reject)=>
{
    setTimeout(()=>
    {
        if(username==="john_doe")
        {
            resolve(12345);
        }
        else
        {
            reject(`User ${username} not found `);
        }
        
    },1000)
})
}

function getUserProfile(userid)
{
    return new Promise((resolve,reject)=>)
    {
        setTimeout(()=>
        {
            if(userid===12345)
            {
                resolve(
                    {
                        userid: userid,
                        uname: "john doe",
                        email: "test@www.com",
                        age: 32
                    }
                )
            }
            else{
                reject(`User profile not found for the user id :${userid}`)
            }
        },1000)
    }
}


function userPosts(userid)
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            if(userid===12345)
        {
            resolve([
                {id:1,post:"Hello"},
                {id:2,post: "welcome"},
                {id:3,post:"welldone"}
            ]);
        }
        else{
            reject(`No user posts are posted for the userid: ${userid}`);
        }
        },1200)
        
        
    })
}


async function getUserCompleteInfo(username)
{
    console.log("Getting the full user information");
    
}