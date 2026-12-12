//Increment / Decrement Operators Assignment 
//scenario 1

//q1
// let i = 11; 
// i = i++ + ++i; 
// console.log(i); //24

//q2

// let a = 11; 
// let b = 22; 
// let c; 
// c = a + b + a++ + b++ + ++a + ++b; //103
// //11+22+11(a12)+22(b23)+13+24
// console.log("a=" + a); //13
// console.log("b=" + b); //24
// console.log("c=" + c); //103


// //q3
// let j = 0; 
// j = j++ - --j + ++j - j--; //0
// //0(j1)-0(j0)+1(j1)-1(j0)
// console.log(j); //0


//q4

// let d = true; 
// console.log(d); //1

//q5

// let i = 1; 
// let j = 2; 
// let k = 3; 
// let m = i-- - j-- - k--; //=-4
// //1(i0)-2(j1)-3(k2)
// console.log("i=" + i); //0
// console.log("j=" + j); //1
// console.log("k=" + k); //2
// console.log("m=" + m); //-4

//q6

// let a = 1; 
// let b = 2; 
// console.log(--b - ++a + ++b - --a); //1-2+2-1//0

//q7

// let i = 19; 
// let j = 29; 
// let k; 
// let m = i-- - j-- - k--; //19(i18)-29(j28)-Nan=-10-nan= Nan
// //k is not defined so k=undefined. internally converted into Nan
// console.log("i=" + i); //18
// console.log("j=" + j); //28
// console.log("k=" + k); //undefined//Nan
// console.log("m=" + m); //Nan


//Q8

// let i = 11; 
// let j = --(i++); //Invalid left-hand side expression in prefix operation


//q9

// let m = 0; 
// let n = 0; 
// let p = --m * --n * n-- * m--; //-1*-1*-1*-1=1
// console.log(p); //1

//q10

// let a = 1; 
// a = a++ + ++a * --a - a--; //1+3*2-2=5
// //a++=1  //a=2
// //++a=3   //a=3
// //--a=2   //a=2
// //a--=2   //a=2 
// console.log(a); //5


//q11

// let a = 11++; 
// console.log(a); //increment, decrement, can be applied on variable on . so, Nan


//q12

let ch = "A"; 
console.log(ch++); //A is not a number-->Nan
console.log(ch);//Nan
console.log(++ch);//Nan


//q13

let d = 1.5; 
let D = 2.5; 
console.log(d++ + ++D); //1.5+3.5=5
console.log(d); //2.5
console.log(D); //3.5

//q14

// let x = 5; 
// console.log(x++); //5
// console.log(++x); //7
// console.log(x--); //7
// console.log(--x); //5

//q15

// let x = 10; 
// x = x++ + x++ + ++x; //10+11+13=34
// console.log(x); //34

//q16
// let a = 5; 
// let b = a++;//5
// console.log(a);//6 
// console.log(b); //5

//q17
let a = 5; 
let b = ++a; //6
console.log(a); //6
console.log(b); //6


//q18
// let x = 10; 
// console.log(x++ + ++x); //22

//q19
let x = 5; 
x++; //5
++x; //7
x--; //7
--x; //5
console.log(x);//5
