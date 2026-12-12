
//Q1
console.log(typeof 42); // number
console.log(typeof "hello"); //string
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof null);// object

//Q2
let a = 25; 
let b = "JavaScript"; 
let c = false; 
let d; 
let e = 3.14; 

console.log(typeof a);//number
console.log(typeof b);//string
console.log(typeof c);//boolean
console.log(typeof d);//undefined
console.log(typeof e);//number


//Q3
console.log(typeof (5 + "3")); //string
console.log(typeof (5 - "3")); //number
console.log(typeof ("5" * 2)); //number

//Scenario 2
//Q1
var x = 10; 
var x = 20; 
console.log(x);//20

//Q2
// let y = 30; 
// let y = 40; 
// console.log(y);//Y alredy declared. with let re declaration not possible


//Q3
// const z = 50; 
// z = 60; 
// console.log(z); //error-Assignment to constant varaible. redeclaration or initialization i not possible with Const.


//Q4
{ 
var p = 100; 
let q = 200; 
const r = 300; 
//console.log(r);

} 
console.log(p); //100
//console.log(q); //not defined as scope is in block
//console.log(r); //not defined as scope is in block


//Q5
console.log(t); //15
var t = 15; 
//console.log(q);//cannot access q before initialization 
let q = 25

//scenario 3
//Q6
//A-Z=65-90
//a-z=97-122

console.log("A".charCodeAt(0)); //65
console.log("z".charCodeAt(0)); //122
console.log("O".charCodeAt(0)); //79

//q7
console.log(String.fromCharCode(65)); //A
console.log(String.fromCharCode(97)); //a
console.log(String.fromCharCode(48)); //0

//q8
let char1 = "B"; 
let char2 = "A"; 
console.log(char1.charCodeAt(0) - char2.charCodeAt(0)); //1


//scenario 4

//q1
console.log("Hello" + + "World");//HelloNaN
console.log("5" + 3); //53
console.log(5+ "3"); //53
console.log("5" + "3"); //53


//q2
console.log(10+ 20); //30
console.log(15-7); //12
console.log(6 * 8); //48
console.log(2** 3); //means 2^3=2*2*2=8


//Q3


console.log("10" - 5); //5
console.log("15" * 2); //30
console.log("8" / 4); //2
console.log("2"** 3);// 8 

//Q4

let num1 = 12; 
let num2 = 8; 
console.log(num1 + num2); //20
console.log(num1 - num2); //4
console.log(num1 * num2); //96
console.log(num1 ** 2); //144

//scenario 5:
//q1
let g = 5; 
console.log(g++); //5
console.log(g); //6

//q2

let h = 8; 
console.log(++h); //9
console.log(h); //9

//q3
let i = 10; 
console.log(i--); //10
console.log(i); //9

//q4
let j = 15; 
console.log(--j); //14
console.log(j); //14

//q5
let k = 20; 
k++; //20
++k; //22
k--; //21
console.log(k); //21


















