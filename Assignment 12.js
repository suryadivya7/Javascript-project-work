//1.Q1. Square of Numbers 
const arr=[1,2,3,4,5];
let square=arr.map((ele)=> ele*ele);
console.log(square);

//2. Convert Names to Uppercase

const names = ["surya", "divya", "joshi", "tanvi"];

let upper=names.map((ele)=>ele.toUpperCase());

console.log(upper);

//3.Add 10 to Every Number 

const num=[20,30,40,50];

let add=num.map((ele)=>ele+10);
console.log(add);

//4.Extract Employee Names 

const Employee=[
    {name: "Divya", salary: 50000},
    {name: "Tanvi", salary:1000},
    {name: "Joshi", salary:800}
];

let nam=Employee.map((ele)=>ele.name);
console.log(nam);

//5.Find Even Numbers 

const seq=[10,15,20,25,30,35,40];

let even=seq.filter((ele)=> ele%2==0)

console.log(even);

//6.Find Numbers Greater Than 50 

const digits=[25,60,45,80,30,90,55];

let greater=digits.filter((ele)=> ele>50);

console.log(greater);

//7.Filter Active Users 

const users=[
    {name: "Divya", Active:true, salary: 50000},
    {name: "Tanvi", Active: false, salary:1000},
    {name: "Joshi", Active: true, salary:800}
];

let act=users.filter((ele)=> ele.Active==true)

console.log(act);

//8.Find Employees With Salary Greater Than 60,000

const employees = [ 
{ name: "John", salary: 50000 }, 
{ name: "David", salary: 75000 }, 
{ name: "Sarah", salary: 90000 }, 
{ name: "Mike", salary: 55000 } 
]; 

let sal=employees.filter((ele)=> ele.salary > 60000);
console.log(sal);

//9. Calculate Sum 

const numbers1 = [10, 20, 30, 40, 50];

let sum= numbers1. reduce((total, ele)=> total+ele, 0 );

console.log(sum);

//10.Find maximum number

const numbers = [45, 78, 23, 90, 56, 12]; 

let max=numbers.reduce((acc,ele)=> Math.max(acc,ele));

console.log(max);


//11. Calculate Total Salary

const employees1 = [ 
{ name: "John", salary: 50000 }, 
{ name: "David", salary: 60000 }, 
{ name: "Sarah", salary: 70000 } 
]; 

let tot=employees1.reduce((total,ele)=> (total+ele.salary) , 0);

console.log(tot);

//Q12. Count Occurrences 

const numbers2 = [1, 2, 2, 3, 1, 4, 2, 3, 3]; 
let acc={};
let occu=numbers2.reduce((acc,ele)=>
{
    acc[ele]=( acc[ele] || 0 ) +1;
    return acc;

},{});
console.log(occu);

//q13:Get Names of High-Salary Employees

const employees2 = [ 
{ name: "John", salary: 50000 }, 
{ name: "David", salary: 80000 }, 
{ name: "Sarah", salary: 95000 }, 
{ name: "Mike", salary: 45000 } 
];

let nam1= employees2.filter((ele)=> ele.salary>60000).map((ele)=> ele.name);
console.log(nam1);

//q14.Double Only Even Numbers 

const num1=[1,2,3,4,5,6,7,8];

let even1=num1.filter((ele)=> ele%2==0).map((ele)=> ele*2);

console.log(even1);

//Q15. . Total Salary of Employees With Salary > 60,000

const employees3 = [ 
{ name: "John", salary: 50000 }, 
{ name: "David", salary: 80000 }, 
{ name: "Sarah", salary: 95000 }, 
{ name: "Mike", salary: 45000 } 
]; 

let total=employees3.filter((ele)=> ele.salary>60000).map((ele)=> ele.salary).reduce((sum,ele)=> sum+ele,0);

console.log(total);

//Q16. Sum of Even Numbers 


const numbers3 = [10, 15, 20, 25, 30, 35, 40]; 

let sum1=numbers3.filter((ele)=> ele%2==0).reduce((sum,ele)=> sum+ele ,0);
console.log(sum1);

//Q17. Product Price Calculation 

const products = [ 
{ name: "Laptop", price: 80000 }, 
{ name: "Mouse", price: 1500 }, 
{ name: "Keyboard", price: 3000 }, 
{ name: "Monitor", price: 20000 } 
]; 

let cost=products.filter((ele)=> ele.price).reduce((sum,ele)=> sum+ele.price ,0);
console.log(cost);

//Q18. Find Highest-Paid Employee 

const employees4 = [ 
{ name: "John", salary: 55000 }, 
{ name: "David", salary: 85000 }, 
{ name: "Sarah", salary: 95000 }, 
{ name: "Mike", salary: 65000 } 
]; 

//let emp=employees4.reduce((max,ele)=> Math.max(max,ele.salary),0);

let emp=employees4.reduce((max,ele)=>ele.salary>max.salary ? ele:max);
console.log(emp);

//Q19. Calculate Average Salary 
const employees5 = [ 
{ name: "John", salary: 50000 }, 
{ name: "David", salary: 70000 }, 
{ name: "Sarah", salary: 90000 }, 
{ name: "Mike", salary: 60000 } 
]; 

//console.log(employees5.length);
let total1=employees5.reduce((accu,ele)=> (accu+ele.salary) , 0);
let avg= total1/employees5.length;
console.log(avg);

//Q20. IT Department Total Salary 

const employees6 = [ 
{name: "John", department: "IT", salary: 60000 },
 { name: "David", department: "HR", salary: 50000 },
  { name: "Sarah", department: "IT", salary: 90000 }, 
  { name: "Mike", department: "HR", salary: 70000 }, 
  { name: "Alex", department: "IT", salary: 80000 } ]; 

let it=employees6.filter((ele)=> ele.department == "IT").reduce((tot,ele)=> tot+ele.salary ,0);

console.log(it);

//Bonus challenge

//taskA : Get names of all IT employees.

const employees7 = [ 
{ name: "John", age: 28, department: "IT", salary: 60000 },
 { name: "David", age: 35, department: "HR", salary: 50000 },
  { name: "Sarah", age: 30, department: "IT", salary: 90000 }, 
  { name: "Mike", age: 25, department: "Finance", salary: 70000 },
   { name: "Alex", age: 32, department: "IT", salary: 80000 } ]; 

   let nameit=employees7.map((ele)=> ele.name);
   console.log(nameit);

   //Task B: Get names of employees whose salary is greater than 70,000. 

   let sal1=employees7.filter((ele)=> ele.salary>70000);
   console.log(sal1);

   //Task C: Calculate total salary of IT employees

   let totsal=employees7.filter((ele)=> ele.department=="IT").reduce((tot,ele)=> tot+ele.salary ,0);
   console.log(totsal);

   //Task D: Find the highest-paid employee.

   let hpaid=employees7.reduce((max,ele)=> ele.salary >max.salary ? ele : max);
   console.log(hpaid);

   //Task E: Calculate the average salary of all employees

   let totsal1=employees7.reduce((tot,ele)=> tot+ele.salary , 0);

   let avgsal=totsal1/employees7.length;

   console.log(avgsal);

   //Task F: Create an array containing employee names in uppercase

   let upname=employees7.map((ele)=>ele.name.toUpperCase());
   console.log(upname);

   //Task G: Find employees whose age is greater than 30 and return only their names. 

   let grtname=employees7.filter((ele)=> ele.age>30).map((ele)=>ele.name);
   console.log(grtname);

   //Task H: Find the total salary of employees whose age is greater than 30.

   let totsal2=employees7.filter((ele)=> ele.age>30).reduce((tot,ele)=> tot+ele.salary , 0);
   console.log(totsal2);

   