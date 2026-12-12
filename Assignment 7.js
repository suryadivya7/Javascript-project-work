//Question 1.1: What will be the output of the following code? 


let browser = 'firefox'; 
switch (browser) { 
case 'chrome': 
console.log('launching chrome'); 
break; 
case 'firefox': 
console.log('launching firefox'); 
break; 
case 'edge': 
console.log('launching edge'); 
break; 
default: 
console.log('browser not supported'); 
break; 
} //launching firefox

//Question 1.2: What will be the output? 

let environment = 'staging'; 
switch (environment.toLowerCase()) { 
case 'dev': 
console.log('development environment');
break; 
case 'staging': 
console.log('staging environment'); 
break; 
case 'prod': 
console.log('production environment'); break; 
default: 
console.log('unknown environment'); 
break; 
} //staging environment

//Question 1.3: What will be the output? 

let testType = 'API'; 
switch (testType.trim().toLowerCase()) { 
case 'ui': 
console.log('running Ul tests'); 
break; 
case 'api': 
console.log('running API tests'); 
break; 
case 'mobile': 
console.log('running Mobile tests'); break; 
default: 
console.log('test type not recognized'); break; 
}//running API tests

//Question 2.1: What will be the output? 

let score= 85; 
switch (score) { 
case 100: 
console.log('perfect score'); 
break; 
case 90: 
console.log('excellent'); 
break; 
case 85: 
console.log('very good'); 
break; 
default: 
console.log('keep improving'); 
break; 
} //very good

//Question 2.2: What will be the output? 

let statusCode = 404; 
switch (statusCode) { 
case 200: 
console.log('success'); 
break;
case 404: 
console.log('not found'); 
break; 
case 500: 
console.log('server error'); 
break; 
default: 
console.log('unknown status'); 
break; 
}//not found

//Question 3.1: What will be the output? 

let isElementVisible = true; 
switch (isElementVisible) { 
case true: 
console.log('element is visible'); 
break; 
case false: 
console.log('element is hidden'); 
break; 
default: 
console.log('invalid state'); 
break; 
} //element is visible

//Question 3.2: What will be the output? 

let testPassed = false; 
switch (testPassed) { 
case true: 
console.log('test passed'); 
break; 
case false: 
console.log('test failed'); 
break; 
default: 
console.log('test result unknown'); 
break; 
}//test failed

//Question 4.1: What will be the output when default is not at the end? 

let browser1 = 'opera'; 
switch (browser1) { 
case 'chrome': 
console.log('chrome launched'); 
break; 
case 'firefox': 
console.log('firefox launched'); 
break; 
default: 
console.log('browser not in main list'); 
break;
case 'opera': 
console.log('opera launched'); 
break; 
case 'safari': 
console.log('safari launched'); 
break; 
} //opera launched(default will be considered as last cond, even you placed in between)


//Question 4.2: What will be the output? 

let platform = 'android'; 
switch (platform) { 
case 'windows': 
console.log('windows platform'); 
break; 
default: 
console.log('other platform'); 
break; 
case 'mac': 
console.log('mac platform'); 
break; 
case 'linux': 
console.log('linux platform'); 
break; 
} //other platform

//Question 5.1: What will be the output when break statements are missing? 

let grade = 'B'; 
switch (grade) { 
case 'A':  
console.log('excellent'); 
case 'B': 
console.log('good'); 
case 'C': 
console.log('average'); 
default: 
console.log('grade processed'); 
}//good,average,grade processed

//Question 5.2: What will be the output? 
let priority='high'; 
switch (priority) { 
case 'critical': 
console.log('critical priority'); 
break; 
case 'high': 
console.log('high priority'); 
case 'medium': 
console.log('medium priority');
break; 
case 'low': 
console.log('low priority'); 
break; 
} //high priority,medium priority

//Question 6.1: What will be the output for this locator strategy switch? 

let locatorType = 'xpath'; 
switch (locatorType) { 
case 'id': 
console.log('finding element by ID'); 
break; 
case 'xpath': 
console.log('finding element by XPath'); 
break; 
case 'css': 
console.log('finding element by CSS'); 
break; 
case 'text': 
console.log('finding element by text'); 
break; 
default: 
console.log('invalid locator type'); 
break; 
}//finding element by XPath

//Question 6.2: What will be the output for this user role scenario? 

let userRole = 'admin'; 
switch (userRole) { 
case 'admin': 
console.log('full access granted'); 
break; 
case 'customer': 
console.log('customer access granted'); 
break; 
case 'guest': 
console.log('limited access granted'); 
break; 
default: 
console.log('access denied'); 
break; 
} //full access granted

//Question 6.3: What will be the output for this payment method scenario? 

let paymentMethod = 'UPI'; 
switch (paymentMethod.toLowerCase()) { 
case 'upi': 
console.log('processing UPI payment'); 
break; 
case 'card': 
console.log('processing card payment');
break; 
case 'paypal': 
console.log('processing PayPal payment'); 
break; 
case 'cash': 
console.log('processing cash payment'); 
break; 
default: 
console.log('payment method not supported'); break; 
}//processing UPI payment

//Question 7.1: What will be the output? 

let browser2 = 'edge'; 
switch (browser2) { 
case 'chrome': 
case 'chromium': 
console.log('chromium-based browser'); 
break; 
case 'firefox': 
console.log('mozilla browser'); 
break; 
case 'edge': 
case 'ie': 
console.log('microsoft browser'); 
break; 
default: 
console.log('other browser');
break; 
} //microsoft browser

//Question 7.2: What will be the output? 

let day = 'saturday'; 
switch (day.toLowerCase()) { 
case 'monday': 
case 'tuesday': 
case 'wednesday': 
case 'thursday': 
case 'friday': 
console.log('weekday'); 
break; 
case 'saturday': 
case 'sunday': 
console.log('weekend'); 
break; 
default: 
console.log('invalid day'); 
break; 
} //weekend

//What will be the output for this loan interest rate scenario


let loanType = 'home';
switch (loanType) { 
case 'home': 
console.log('interest rate: 8%'); 
break; 
case 'car': 
console.log('interest rate: 10%'); 
break; 
case 'education': 
console.log('interest rate: 6%'); 
break; 
case 'personal': 
console.log('interest rate: 12%'); 
break; 
default: 
console.log('loan type not available'); 
break; 
}//interest rate: 8%

//Question 8.2: What will be the output for this ride booking scenario? 

let rideType = 'sedan'; 
switch (rideType) { 
case 'mini': 
console.log('mini car booked - $5'); 
break; 
case 'sedan':
console.log('sedan car booked - $8'); 
break; 
case 'suv': 
console.log('SUV booked - $12'); 
break; 
case 'bike': 
console.log('bike booked - $3'); 
break; 
default: 
console.log('ride type not available'); 
break; 
} //sedan car booked - $8

//Question 9.1: What will be the output of both approaches? 

let testResult = 'pass'; 
// Switch approach 
switch (testResult) { 
case 'pass': 
console.log('test passed - switch'); 
break; 
case 'fail': 
console.log('test failed - switch'); 
break; 
default: 
console.log('unknown result - switch'); 
break; 
}//test passed - switch


// If-else approach 
if (testResult === 'pass') { 
console.log('test passed - if-else'); 
} else if (testResult === 'fail') { 
console.log('test failed - if-else'); 
} else { 
} 
console.log('unknown result - if-else'); //test passed - if-else, unknown result - if-else

//Question 9.2: What will be the output when no case matches? 

let device = 'smartwatch'; 
switch (device) { 
case 'mobile': 
console.log('mobile device'); 
break; 
case 'tablet': 
console.log('tablet device'); 
break; 
case 'desktop': 
console.log('desktop device'); 
break; 
default: 
console.log('device type: ' + device); 
break; 
}//device type: smartwatch

