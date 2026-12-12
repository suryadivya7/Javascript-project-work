//scenario 1
//q1

console.log(5 ==  5); //true
console.log(7 > 3); //true
console.log(2 < 1); //false

//q2

let x = 25; 
let y = 15; 
if (x > y) { 
console.log('x is greater'); 
} 
else { 
console.log('y is greater'); 
} //x is greater

//q3

let score = 85; 
if (score >= 90) { 
console.log('Grade A'); 

}

else { 
console.log('Grade B'); 
}// grade B

//scenario 2
//q1

if (true) {  
console.log('always executed'); 
}
else { 
console.log('never executed'); 
}//always executed 

//q2

if (false) { 
console.log('not reachable'); 
}

else { 
console.log('always executed'); 
} //always executed


//q3

let isTestPassed = true; 
if (isTestPassed) { 
console.log('test passed'); 
}
else { 
console.log('test failed'); 
} //testpassed


//scenario 3
//q1
let isVisible = false; 
if (isVisible) { 
console.log('element is visible'); 
}
else { 
console.log('element is hidden'); 
} //element is hidden

//q2

let isLoggedIn = true; 
let hasPermission = false; 
if (isLoggedIn) {  
console.log('user logged in'); 
}
if (hasPermission) { 
console.log('access granted'); 
}
else { 
console.log('access denied'); 
} //user logged in//access denied

//q3

let num1 = 5; 
let num2 = "5"; 
console.log(num1 == num2); //true
console.log(num1 === num2); //false

//q4
let value1 = 0; 
let value2 = "0"; 
console.log(value1==value2); //true
console.log(value1 === value2); //false

//q5

console.log(true == 1); //true
console.log(true === 1); //false
console.log(false == 0); //true
console.log(false === 0); //false

//scenario 5
//q1

console.log("" == 0); //true
console.log("" === 0); //false
 //converts [] to [].toString()==" "==0
console.log([] == 0);//true
console.log([] === 0); //false

//q2
//null=0
//typeof null=object

console.log(null == undefined); //true
console.log(null === undefined); // false

//q3

console.log(typeof null); //object
console.log(typeof undefined); //undefined

//sceanrio 6
//q1

if (null === undefined) { 
console.log('they are strictly equal'); 
}
else { 
console.log('they are not strictly equal'); //they are not strictly equal
}

//q2

if (null == undefined) {  
console.log('they are loosely equal'); 
}
else { 
console.log('they are not loosely equal'); 
} //they are loosely equal

//q3
let data = null; 
if (data === null) { 
console.log('data is null'); 
}
else { 
console.log('data has value'); 
} //data is null


//scenario 7
//q1

let browser = 'firefox'; 
if (browser=== 'chrome') { 
console.log('launch chrome'); 
}
if (browser === 'firefox') { 
console.log('launch firefox'); 
}
if (browser === 'edge') { 
console.log('launch edge'); }
else { 
console.log('unsupported browser'); 
} //launch firefox, unsupported browser


//q2

let browser1 = 'firefox'; 
if (browser1 === 'chrome') { 
console.log('launch chrome'); }
else if (browser1 === 'firefox') { 
console.log('launch firefox'); }
else if (browser1 === 'edge') { 
console.log('launch edge'); }
else { 
console.log('unsupported browser'); 
} //launch firefox

//q3
let environment = 'staging'; 
if (environment === 'dev') { 
console.log('development environment'); }
if (environment === 'staging') { 
console.log('staging environment'); }
if (environment === 'prod') { 
console.log('production environment'); }
else { 
console.log('unknown environment'); }//staging environment, unknown environment

//q4

let testStatus = 'pass'; 
let executionTime = 5; 
if (testStatus === 'pass') { 
console.log('test passed'); }
else if (testStatus === 'fail') { 
console.log('test failed'); }
else { 
console.log('test skipped'); 
} 
if (executionTime>10) { 
console.log('slow execution'); }
else { 
console.log('fast execution'); 
} //test passed, fast execution

//q5

let userName = ""; 
let userAge = 0; 
if (userName === "") { 
console.log('empty username'); }
if (userAge === 0) { 
console.log('zero age'); }
if (userName == userAge) { 
console.log('username equals age'); }
if (userName === userAge) { 
console.log('username strictly equals age'); }
//empty username, zero age, , username equals age


//scenario 9
//q1

let device = 'mobile'; 
if (device === 'desktop') { 
console.log('desktop view'); }
if (device === 'mobile') { 
console.log('mobile view'); }
if (device === 'tablet') { 
console.log('tablet view'); }
else { 
console.log('unknown device'); 
} //mobile view, unknown device


//q2
let device1 = 'mobile'; 

if (device1 === 'desktop') { 
console.log('desktop view'); }
else if (device1=== 'mobile') { 
console.log('mobile view'); }
else if (device1 === 'tablet') { 
console.log('tablet view'); }
else { 
console.log('unknown device'); 
} //mobile view
















