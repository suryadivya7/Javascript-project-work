//IF-ELSE AND SWITCH-CASE ASSIGNMENT 
//q1-Find out the greatest number out of three different given numbers. 

let n1=25;
let n2=78;
let n3=87;
console.log(`Given numers are : ${n1}, ${n2}, ${n3}`);

if((n1>=n2) & (n1>=n3))
{

    console.log(`${n1} is greater number`);
}
else if((n2>=n1) & (n2>=n3))
{
    console.log(`${n2} is greater number`);
}
else if((n3>=n1) & (n3>=n2))
{
    console.log(`${n3} is greatest number`);
}
else
{
    console.log("All numbers are equal");
}

//console.log(Math.max(n1,n2,n3));


//q2
//Find out the greatest number out of four different given numbers. 

let a=25;
let b=78;
let c=87;
let d=97;

console.log(`Given numbers are: ${a}, ${b}, ${c}, ${d}`);

if (a>b & a>c & a>d)
{
    console.log(`${a} is greater number`);
}
else if (b>a & b>c & b>d)
{
    console.log(`${b} is greater number`);
}
else if (c>a & c>b & c>d)
{
    console.log(`${c} is greater number`);
}
else if (d>a & d>b & d>c)
{
    console.log(`${d} is greater number`);
}
else
{
    console.log("all are equal");
}
//console.log(Math.max(a,b,c,d));

//q3: Write a JavaScript program to test whether a number is positive or negative

//q4: 4. WAP to check whether a number is odd or even using If-Else

let num=456

console.log(`The given number is : ${num}`);

if(num%2 == 0)
{
    console.log(`The given number ${num} is even number`);
}
else
{
    console.log(`The given numbe is ${num} is odd number`);
}

//q5:. WAP to check whether the given alphabet character is a Vowel or Consonant using Switch-Case. 

let text='c';

switch (text.toUpperCase()) {
    case 'A':
        console.log("It is a vowel");
        break;
    case 'E':
        console.log("It is a vowel");
        break;
    case 'I':
        console.log("It is a vowel");
        break;
    case 'O':
        console.log("It is a vowel");
        break;  
    case 'U':
        console.log("It is a vowel");
        break;      
    default:
        console.log(`it's a consonant`);
        break;
}

//q6: WAP to run your test cases in a specific environment such as QA, Stage, Dev, UAT, or Prod using Switch-Case. 

let env="divya";

switch (env) {
    case "Qa":        
        console.log("Run your testcases in QA env");
        break;
    case "Stage":        
        console.log("Run your testcases in Stage  env");
        break;    
    case "Dev":        
        console.log("Run your testcases in Dev env");
        break;    
    case "UAT":        
        console.log("Run your testcases in UAT env");
        break;   
    case "Prod":        
        console.log("Run your testcases in Prod env");
        break;     

    default:
        console.log("Do not run your tetsacses now");
        break;
}

//q7: WAP to book a specific type of car from the Uber app using Switch-Case

let cartype="divya";

switch (cartype) {
    case "Mini":
        console.log("You booked Mini type of car");      
        break;

    case "Sedan":
        console.log("You booked Sedan type of car");      
        break;

    case "SUV":
        console.log("You booked SUV type of car");      
        break;  
        
    case "Premium":
        console.log("You booked Premium type of car");      
        break;

    default:
        console.log("Please select the right car type");
        break;
}

//q8: WAP to launch browsers using If-ElseIf and Switch-Case. 

//switch case:

let browser="div";

switch (browser.toUpperCase().trim()) {
    case "CHROME":
        console.log("Launch browser in chrome browser");
         break;
    case "OPERA":
        console.log("Launch browser in opera browser");
        break;
    case "FIREFOX":
        console.log("Launch the browser in firefox browser");
        break;
    case "EDGE":
        console.log("Launch the browser in edge");
        break;   
    default:
        console.log("Please pass the right browser name");
        break;
}
//using if-else

    let brwser="div";

    if(brwser=="chrome")
    {
        console.log("Launch the browser in chrome browser");
    }
    else if(brwser=="firefox")
    {
        console.log("launch the browser in firefox broser");
    }
    else if(brwser=="edge")
    {
        console.log("Launch the browser in edge browser");
    }
    else if(brwser=="opera")
    {
        console.log("Launch the browser in opera browser");
    }
    else
    {
        console.log("Please pass the right browser name");
    }
    //q9: WAP to define the interest rate based on the Loan Type using Switch-Case. 

    let loantype="Housing loan";

    let salary=45000;

    switch (loantype) {
        case "Car loan":
            console.log("interest rate is 11%");         
            break;
        case "Housing loan":
            console.log("Loan basis on Salary");
            if(salary<35000)
            {
                console.log("NOT APPLICABLE FOR Housing Loan");
            }
            else
            {
                console.log("interest rate is 21%");
            }
            break;
        case "Personal loan":
            console.log("interest rate is 10%");
            break;
        case "Education loan":
            console.log("interest rate is 8%");
            break;

        default:
            console.log("Provide proper loan type to calcuate the interest rate");

            break;
    }

    //q10 Check whether a given year is a Leap Year using If-Else. 

    let year=2023;

    if (year%4==0)
    {
        console.log(`${year} is a  leap year`);
    }
    else
        {
        console.log(`${year} is  not a leap year`);
    }

    //q11: . Find the Smallest Number Out of Three Numbers using If-Else. 

    let i1=45;
    let i2=12;
    let i3=78;

    if (i1<i2 & i1<i3)
    {
        console.log(`${i1} is smallest number`);

    }
    else if (i2<i1 & i2<i3)
    {
        console.log(`${i2} is smaller number`);
    }
    else if (i3<i & i3<i2)
    {
        console.log(`${i3} is smaller number`);
    }
    else{
        console.log("All numebrs are equal");
    }
    //console.log(Math.min(i1,i2,i3));

    //q12:Check Whether a Number is Divisible by Both 5 and 11 using If-Else. 

    let n=25;
   

    if(n%5==0 & n%11==0)
    {
        console.log(`${n} is divisible by both 5 and 11`);
    }
    else{
        console.log(`${n} is not divisible by 5 and 11`);
    }

    //q13: . Find Whether a Number is Positive, Negative, or Zero using If-Else-If.

    let number='A';


    if (number==0)
    {''
        console.log("Number is Zero");

    }
    else if(number<0)
    {
        console.log("Number is negative");
    }
    else if(number>0)
    {
        console.log("number is positive");

    }
    else{
        console.log("Provide proper input");
    }

//q14: Check Eligibility for Driving License

let age=5;

if(age >=18)
{
console.log("Eligible for voting");
}
else
{
    console.log("Not eligible for voting");
}

//q15: Student Grade Calculator using If-Else-If. 

let marks=66;

if(marks>=90 & marks<=100)
{
    console.log("Grade A");
}
else if(marks>=80 & marks<=89)
{
console.log("Grade B");
}
else if(marks>=70 & marks<=79)
{
    console.log("Grade C");
}
else if(marks>=60 & marks<=69)
{
    console.log("Grade D");

}
else
{
    console.log("Grade F");
}

//q16: Check Valid Triangle

let a1 =10;
let b1=14;
let c1=5;

if((a1+b1)>c1 & (a1+c1)>c1 & (b1+c1)>a1)
{
    console.log("valid triangle");
}
else
{
    console.log("not a valid triangle");
}


//q17 . Identify the Type of Triangle using If-Else-If

let side1= 5;
let side2=6;
let side3=8;

if(side1==side2 & side2==side3 & side3==side1)
{
console.log("It is an equilateral triangle");
}
else if(side1==side2 || side2==side3 || side3==side1)
{
    console.log("It is an Isosceles trianngle");
}
else
{
    console.log("It is a Scalene triangle");

    
    //q18:Check Whether a Character is Uppercase, Lowercase, Digit, or Special Character
    //q19: Day of the Week Using Switch-Case

    let day=9;

    switch (day) 
    {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        case 4:
            console.log("Thursday");
            break;
        case 5:
            console.log("Friday");
            break;
        case 6:
            console.log("Saturday");
            break;
        case 7:
            console.log("sunday");
            break;                    
        default:
            console.log("Invalid day");
            break;
    }}

    //q20: . Month Name Using Switch-Case

    let month=13;

    switch (month) {
        case 1:
            console.log("January");
            break;
        case 2:
            console.log("february");
            break;
        case 3:
            console.log("March");
            break;
        case 4:
            console.log("April");
            break;
        case 5:
            console.log("May");
            break;
        case 6:
            console.log("June");
            break;
        case 7:
            console.log("July");
            break;
        case 8:
            console.log("August");
            break;
        case 9:
            console.log("September");
            break;
        case 10:
            console.log("October");
            break;
        case 11:
            console.log("November");
            break;
        case 12:
            console.log("Decmber");
            break;
        default:
            console.log("Invalid month");
            break;
    }

    //q21: Calculator Using Switch-Case

    let operator='=';

    switch (operator) {
        case '+':
            console.log("Addition");
            break;
        case '-':
            console.log("Subtraction");
            break;
        case '*':
            console.log("Multiplication");
            break;
        case '/':
            console.log("division");
            break;
        case '%':
            console.log("modulus");
            break;        
  
        default:
            console.log("Invalid operator");
            break;

    }

    //q22: Login Profile Using Switch-Case

    let profile="admin";

    switch (profile.toUpperCase().trim()) {
        case "ADMIN":
            console.log("login with admin profile");         
            break;
        case "BUYER":
            console.log("login with buyer profile");
            break;
        case "SELLER":
            console.log("login with seller profile");
            break;
        case "GUEST":
            console.log("login with guest profile");
            break;
                
        default:
            console.log("Invalid user profile");
            break;
    }

    //Q23: Test Execution Based on Environment using Switch-Case.

    let env1='de';

    switch (env1.toUpperCase().trim()) {
        case 'QA':
            console.log("Running Regression Test Suite ");
            break;
        case 'STAGE':
            console.log("Running Sanity Test Suite ");
            break;
        case 'DEV':
            console.log("Running Smoke Test Suite ");
            break;
        case 'UAT':
            console.log("Running UAT Test Suite ");
            break;
        case 'PROD':
            console.log("Running Production Smoke Test Suite ");
            break;

        default:
            console.log("Invalid Environment");
            break;
    }

//q24: Browser Launch Based on User Selection
let br="DIVYA";

switch (br.toLowerCase().trim()) {
    case "chrome":
        console.log("Launching Chrome Browser ");
        break;
    case "firefox":
        console.log("Launching Firefox Browser ");
        break;
    case "edge":
        console.log("Launching edge Browser ");
        break;
    case "safari":
        console.log("Launching safari Browser ");
        break;    
    default:
        console.log("Invalid Browser ");
        break;
}

//Q25:Employee Bonus Calculation using Switch-Case. 

let rating=0;

switch (rating) {
    case 5:
        console.log("20% bonus is allocated");
        break;
    case 4:
        console.log("15% bonus is allocated");
        break;
    case 3:
        console.log("10% bonus is allocated");
        break;
    case 2: 
        console.log("5% bonus is allocated");
        break;
    
    default:
        console.log("No bonus");
        break;
}

//q26 ATM Menu Using Switch-Case. 

let option=2;

switch (option) {
    case 1:
        console.log("Check Balance");
        break;
    case 2:
        console.log("Withdraw ");    
        break;
    case 3:
        console.log("Deposit Money");
        break;
    case 4:
        console.log("Cahnge PIN");
        break;
    case 5:
        console.log("Exit");
        break;

    default:
        console.log("Invalid option");
        break;
}

//q27: Check Login Credentials using If-Else. 

let username="admins";
let password="admin1234";

if (username == "admin" & password == "admin123")
{
    console.log("Login Successful ");
}
else if(username != "admin" & password == "admin123")
{
    console.log("Invlaid username wrong");
}
else if(username == "admin" & password != "admin123")
{
    console.log("Invalid Password ");
}
else
{
    console.log("Invalid Username and Password ");
}

//q28: E-Commerce Discount Calculator

let amount=200;

if(amount >=1000)
{
    console.log("20% discount is applied");
    let discount=(amount*20)/100;
    console.log(`original amount is ${amount}
        discount is ${discount}
        Final amount is ${amount-discount}`);
}
else if(amount>=500)
{
    console.log("10% discount is applied");
    let discount=(amount*10)/100;
    console.log(`original amount is ${amount}
        discount is ${discount}
        Final amount is ${amount-discount}`);
}
else if (amount>=250)
{
    console.log("5% discount is applied");
    let discount=(amount*5)/100;
    console.log(`original amount is ${amount}
        discount is ${discount}
        Final amount is ${amount-discount}`);
}
else
{
    console.log("No discount is applied."+" "+ "original amount : "+ amount+" "+"discount is 0"+" "+"Final amount is "+ amount);
}
//q29:  Uber Ride Eligibility. 

let people=4;

if (people>=1 & people<=3)
{
    console.log("Please select Mini");
}
else if(people == 4)
{
    console.log("Please book sedan");
}
else if(people>=5 & people <=6)
{
    console.log("Please book SUV");
}
else 
{
    console.log("Please book a large vehicle");
}

//q30:  Application Access Based on User Role using Switch-Case. 

let roles="developer";

switch (roles.toUpperCase().trim()) {
    case "ADMIN":
        console.log("Full Application Access ");
        break;
    case "MANAGER":
        console.log("Reports + User Management ") ;
        break;
    case "TESTER":
        console.log("Test Management ");
        break;
    case "DEVELOPER":
        console.log("Development Module ");
        break;
    case "GUEST":
        console.log("Read Only Access ");
        break;        

    default:
        console.log("Provide proper role");
        break;
}
//q31: Select Test Suite Based on Execution Type using Switch-Case. 

let etype="regression";

switch (etype.toUpperCase().trim()) {
    case "SMOKE":
        console.log("Executing Smoke Tests ");
        break;
    case "SANITY":
        console.log("Executing Sanity Tests ");
        break;
    case "REGRESSION":
        console.log("Executing Regression Tests ");
        break;
    case "E2E":
        console.log("Executing End-to-End Tests ");
        break;   

    default:
        console.log("Provide execution type");
        break;
}

//q32: . Select Playwright Browser

let bsr="webkit";

switch (bsr.toLowerCase().trim()) {
    case "chromium":
        console.log("Launching Chromium ");
        break;
    case "firefox":
        console.log("Launching Firefox ");
        break;
    case "webkit":
        console.log("Launching WebKit ") ;
        break;

    default:
        console.log("Unsupported Browser ");
        break;
}

//q33: Environment + User Profile using Nested Switch-Case

let env2="PROD";
let up="seller";

switch (env2.toLowerCase().trim()) {
    case "qa":
        console.log("Running tests in QA ");
        switch (up.toUpperCase().trim()) {
            case "ADMIN":
                console.log("Login with admin profile");          
                break;
            case "SELLER":
                console.log("Login with seller profile");          
                break;    
            case "BUYER":
                console.log("Login with buyer profile");          
                break;  
            default:
                console.log("Provide valid profile");
                break;
        }           
        break;
    case "stage":
        console.log("Running tests in STAGE ");
        switch (up.toUpperCase().trim()) {
            case "ADMIN":
                console.log("Login with admin profile");          
                break;
            case "SELLER":
                console.log("Login with seller profile");          
                break;    
            case "BUYER":
                console.log("Login with buyer profile");          
                break;  
            default:
                console.log("Provide valid profile");
                break;
        }           
        break;    
    case "prod":
        console.log("Running tests in PROD ");
        switch (up.toUpperCase().trim()) {
            case "ADMIN":
                console.log("Login with admin profile");          
                break;
            case "SELLER":
                console.log("Login with seller profile");          
                break;    
            case "BUYER":
                console.log("Login with buyer profile");          
                break;  
            default:
                console.log("Provide valid profile");
                break;
        }           
        break;    
    default:
        console.log("provide valid environment")
        break;
}

//q34 Environment + Test Type. 

let env3="qa";
let test="sanity";

switch (env3.toUpperCase().trim()) {
    case "QA":
        switch (test.toUpperCase().trim()) {
            case "SMOKE":
                console.log("Running smoke Tests on QA Environment ");
                break;
            case "SANITY":
                console.log("Running sanity Tests on QA Environment ");
                break;
            case "REGRESSION":
                console.log("Running regression Tests on QA Environment ");
                break; 
            default:
                console.log("provid proper test type");
                break;
              
        }
    break;
    case "PROD":
        switch (test.toUpperCase().trim()) {
            case "SMOKE":
                console.log("Running smoke Tests on PROD Environment ");
                break;
            case "SANITY":
                console.log("Running sanity Tests on PROD Environment ");
                break;
            case "REGRESSION":
                console.log("Running regression Tests on PROD Environment ");
                break; 
            default:
                console.log("provid proper test type");
                break; 
            
        }
    break;
    case "STAGE":
        switch (test.toUpperCase().trim()) {
            case "SMOKE":
                console.log("Running smoke Tests on STAGE Environment ");
                break;
            case "SANITY":
                console.log("Running sanity Tests on STAGE Environment ");
                break;
            case "REGRESSION":
                console.log("Running regression Tests on SATGE Environment ");
                break; 
            default:
                console.log("provid proper test type");
                break;  
              
        }     
    break;      
    case "UAT":
        switch (test.toUpperCase().trim()) {
            case "SMOKE":
                console.log("Running smoke Tests on UAT Environment ");
                break;
            case "SANITY":
                console.log("Running sanity Tests on UAT Environment ");
                break;
            case "REGRESSION":
                console.log("Running regression Tests on UAT Environment ");
                break; 
            default:
                console.log("provid proper test type");
                break;   
              
        }    
    break;              
        
    default:
        console.log("Provide valid environment");
        break;
    }