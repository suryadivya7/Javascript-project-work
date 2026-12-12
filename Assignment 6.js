// //loops

// //1.Print a Message 5 Times 

// for(let i=1;i<=5;i++)
// {
//     console.log("I am Batman");
// }

// //2. Print a Message with Counter 

// for (let j=1;j<=9;j++)
// {
//     console.log("I am Batman "+ j);
// }

// //3.Print Numbers from 10 to 1 

// for (let k=10; k>=1;k--)
// {
//     console.log(k);
// }
// //using do -while loop

// let l=10;
// do
// {
//     console.log(l);
//  l--;
// }
// while (l>=1) 

// //using while loop
// let m=10;

// while(m>=1)
// {
//     console.log(m);
//     m--;
// }
// //4. Print "Hello World" 10 Times 

// let g=1;

// while(g<=10)
// {
//     console.log("Hello World");
//     g++;
// }
//5.Print Multiples of 5 


// for (let i=5; i<=100;i++)
// {
//     if(i%5==0)
//     {
//         console.log(i);
//     }
// }

//while loop

// let i=5;

// while(i<=100)
// {
//     if(i%5==0)
//     {
//     console.log(i);
//     }
//     i++
// }
//do while loop

// let i=5;

// do
// {

// if(i%5==0)
// {
//     console.log(i);
// }
// i++;
// }
// while(i<=100);

//6. Print Odd and Even Numbers 
// let i=1;
// console.log("Even numbers:");
// do
// {
//     if(i%2==0)
//     {
//         console.log(i);
//     }
//          i++;
// }while(i<=100);

// i=1;

// console.log("odd numbers :");
// do{
//     if(i%2!=0)
//     {
//         console.log(i);
//     }
// i++;
// }while(i<=100);

//7.

// let i = 1; 
// while (i <= 1) { 
//console.log("Hi Java"); 
// } 
// 1. What will be the output? ---Hi Java
// 2. How many times will "Hi Java" be printed?---infinity
// 3. Will the program terminate? ---no
// 4. If not, why? --there is no increment/decrement operation to dissatisfy the condition

//8.. Print Characters with Character Codes 

// for(let i=65;i<=90;i++)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
// }

// for (let i= 97; i<=122;i++)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
// }
//console.log(String.fromCharCode(65));

// //using while loop
// let i=65; 

// while(i<=90)
// {
// console.log(String.fromCharCode(i) +"="+i);
// i++;
// }

//  i=97;
// while(i<=122)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
//     i++;
// }

//9.Print the Following Series

// for(let i=0;i<=11;i++)
// {
//     console.log(i*9);
// }
// for (let i=1;i<=10;i++)
// {
//     console.log(i.toFixed(1));
// }
//10.Print Only Vowels 

//console.log("Vowels are:");
// for(let i=90;i<=122;i++)
// {
    
//     let v=String.fromCharCode(i);

//     if("aeiou".includes(v))
//     {
//         console.log(v);
//     }
// }
//using wile loop
// let i=90;
// console.log("Using while loop");
// while(i<=122)
// {
//     let v=String.fromCharCode(i);
//     if("aeiou".includes(v))
//     {
//         console.log( v);
//     }
//     i++;
// }

//11.Use break in a Loop 
//Write a JavaScript program to print numbers from 1 to 10.
//However, when you reach the number whose multiplication by 7 is being evaluated, stop the loop and print: 
//Bye, see you tomorrow 

// for (let i=1;i<10;i++)
// {
//     console.log(i);
//     if(i%7==0)
//     {
//         console.log("Bye, see you tomorrow");
//         break;
//     }
// }

//12. // //loops

// //1.Print a Message 5 Times 

// for(let i=1;i<=5;i++)
// {
//     console.log("I am Batman");
// }

// //2. Print a Message with Counter 

// for (let j=1;j<=9;j++)
// {
//     console.log("I am Batman "+ j);
// }

// //3.Print Numbers from 10 to 1 

// for (let k=10; k>=1;k--)
// {
//     console.log(k);
// }
// //using do -while loop

// let l=10;
// do
// {
//     console.log(l);
//  l--;
// }
// while (l>=1) 

// //using while loop
// let m=10;

// while(m>=1)
// {
//     console.log(m);
//     m--;
// }
// //4. Print "Hello World" 10 Times 

// let g=1;

// while(g<=10)
// {
//     console.log("Hello World");
//     g++;
// }
//5.Print Multiples of 5 


// for (let i=5; i<=100;i++)
// {
//     if(i%5==0)
//     {
//         console.log(i);
//     }
// }

//while loop

// let i=5;

// while(i<=100)
// {
//     if(i%5==0)
//     {
//     console.log(i);
//     }
//     i++
// }
//do while loop

// let i=5;

// do
// {

// if(i%5==0)
// {
//     console.log(i);
// }
// i++;
// }
// while(i<=100);

//6. Print Odd and Even Numbers 
// let i=1;
// console.log("Even numbers:");
// do
// {
//     if(i%2==0)
//     {
//         console.log(i);
//     }
//          i++;
// }while(i<=100);

// i=1;

// console.log("odd numbers :");
// do{
//     if(i%2!=0)
//     {
//         console.log(i);
//     }
// i++;
// }while(i<=100);

//7.

// let i = 1; 
// while (i <= 1) { 
//console.log("Hi Java"); 
// } 
// 1. What will be the output? ---Hi Java
// 2. How many times will "Hi Java" be printed?---infinity
// 3. Will the program terminate? ---no
// 4. If not, why? --there is no increment/decrement operation to dissatisfy the condition

//8.. Print Characters with Character Codes 

// for(let i=65;i<=90;i++)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
// }

// for (let i= 97; i<=122;i++)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
// }
//console.log(String.fromCharCode(65));

// //using while loop
// let i=65; 

// while(i<=90)
// {
// console.log(String.fromCharCode(i) +"="+i);
// i++;
// }

//  i=97;
// while(i<=122)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
//     i++;
// }

//9.Print the Following Series

// for(let i=0;i<=11;i++)
// {
//     console.log(i*9);
// }
// for (let i=1;i<=10;i++)
// {
//     console.log(i.toFixed(1));
// }
//10.Print Only Vowels 

//console.log("Vowels are:");
// for(let i=90;i<=122;i++)
// {
    
//     let v=String.fromCharCode(i);

//     if("aeiou".includes(v))
//     {
//         console.log(v);
//     }
// }
//using wile loop
// let i=90;
// console.log("Using while loop");
// while(i<=122)
// {
//     let v=String.fromCharCode(i);
//     if("aeiou".includes(v))
//     {
//         console.log( v);
//     }
//     i++;
// }

//11.Use break in a Loop 
//Write a JavaScript program to print numbers from 1 to 10.
//However, when you reach the number whose multiplication by 7 is being evaluated, stop the loop and print: 
//Bye, see you tomorrow 

// for (let i=1;i<10;i++)
// {
//     console.log(i);
//     if(i%7==0)
//     {
//         console.log("Bye, see you tomorrow");
//         break;
//     }
// }

//12.// //loops

// //1.Print a Message 5 Times 

// for(let i=1;i<=5;i++)
// {
//     console.log("I am Batman");
// }

// //2. Print a Message with Counter 

// for (let j=1;j<=9;j++)
// {
//     console.log("I am Batman "+ j);
// }

// //3.Print Numbers from 10 to 1 

// for (let k=10; k>=1;k--)
// {
//     console.log(k);
// }
// //using do -while loop

// let l=10;
// do
// {
//     console.log(l);
//  l--;
// }
// while (l>=1) 

// //using while loop
// let m=10;

// while(m>=1)
// {
//     console.log(m);
//     m--;
// }
// //4. Print "Hello World" 10 Times 

// let g=1;

// while(g<=10)
// {
//     console.log("Hello World");
//     g++;
// }
//5.Print Multiples of 5 


// for (let i=5; i<=100;i++)
// {
//     if(i%5==0)
//     {
//         console.log(i);
//     }
// }

//while loop

// let i=5;

// while(i<=100)
// {
//     if(i%5==0)
//     {
//     console.log(i);
//     }
//     i++
// }
//do while loop

// let i=5;

// do
// {

// if(i%5==0)
// {
//     console.log(i);
// }
// i++;
// }
// while(i<=100);

//6. Print Odd and Even Numbers 
// let i=1;
// console.log("Even numbers:");
// do
// {
//     if(i%2==0)
//     {
//         console.log(i);
//     }
//          i++;
// }while(i<=100);

// i=1;

// console.log("odd numbers :");
// do{
//     if(i%2!=0)
//     {
//         console.log(i);
//     }
// i++;
// }while(i<=100);

//7.

// let i = 1; 
// while (i <= 1) { 
//console.log("Hi Java"); 
// } 
// 1. What will be the output? ---Hi Java
// 2. How many times will "Hi Java" be printed?---infinity
// 3. Will the program terminate? ---no
// 4. If not, why? --there is no increment/decrement operation to dissatisfy the condition

//8.. Print Characters with Character Codes 

// for(let i=65;i<=90;i++)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
// }

// for (let i= 97; i<=122;i++)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
// }
//console.log(String.fromCharCode(65));

// //using while loop
// let i=65; 

// while(i<=90)
// {
// console.log(String.fromCharCode(i) +"="+i);
// i++;
// }

//  i=97;
// while(i<=122)
// {
//     console.log(String.fromCharCode(i) +"="+ i);
//     i++;
// }

//9.Print the Following Series

// for(let i=0;i<=11;i++)
// {
//     console.log(i*9);
// }
// for (let i=1;i<=10;i++)
// {
//     console.log(i.toFixed(1));
// }
//10.Print Only Vowels 

//console.log("Vowels are:");
// for(let i=90;i<=122;i++)
// {
    
//     let v=String.fromCharCode(i);

//     if("aeiou".includes(v))
//     {
//         console.log(v);
//     }
// }
//using wile loop
// let i=90;
// console.log("Using while loop");
// while(i<=122)
// {
//     let v=String.fromCharCode(i);
//     if("aeiou".includes(v))
//     {
//         console.log( v);
//     }
//     i++;
// }

//11.Use break in a Loop 
//Write a JavaScript program to print numbers from 1 to 10.
//However, when you reach the number whose multiplication by 7 is being evaluated, stop the loop and print: 
//Bye, see you tomorrow 

// for (let i=1;i<10;i++)
// {
//     console.log(i);
//     if(i%7==0)
//     {
//         console.log("Bye, see you tomorrow");
//         break;
//     }
// }

//12.Print Numbers from 1 to 100 .

// for (let i=1; i<=100; i++)
// {
//     console.log(i);
// }

//13: Print Numbers Divisible by 3 

// for (let i=3;i<=100;i++)
// {
//     if(i%3==0)
//     {
//         console.log(i);
//     }
// }

//14: Print Numbers Divisible by Both 3 and 5 

// for (let i=1;i<100;i++)
// {
//     if(i%3==0 & i%5==0)
//     {
//         console.log(i);
//     }
// }

//15. Calculate the Sum of Numbers 

// let sum=0;

// for (let i=1;i<=100;i++)
// {
//     sum=sum+i;
    
// }
// console.log("sum is :"+ sum);

//16.Calculate the Factorial of a Number 

// let fact=1;
// let n=5;
// for (let i=n;i>0;i-- )
// {
//     fact=fact*i;
// }
// console.log("Factorial of 5 is "+ fact);

//17.Reverse a Number 


//18.Count the Number of Digits 

// let n=123456;
// let count=0;

// for(let i of String(n))
// {
//     count++;
// }
// console.log(count);

//19.Print a Multiplication Table 

// let n=7;

// for(i=1;i<=10;i++)
// {
//     val= n*i;
//     console.log(n + "*" + i + "=" + val);
// }

//20.
