//1. Write the output of the following code: 
let numbers = [5, 10, 15, 20]; 
console.log(numbers[1]); //10
console.log(numbers[4]); //un defined

// 2. What is the difference between (shift()) and (unshift() 
// methods? 
// shift()--removes and returns element from start of an array.
// unshift()--add one or more elelement from starting of the array

//3. Write code to create an array using the Array constructor with values 100, 200, 300. 

//let b=new array[100,200,300];
//console.log(b);

//Write the output: 
let fruits = ['apple', 'banana', 'orange']; 
fruits.reverse(); 
console.log(fruits); //['orange','banana','apple']

//code writing

//1. Create an array of 5 student names and add a new student at the beginning using the appropriate method. 

let student=['divya','tanvi','joshika','santa','varshu'];
student.unshift('lavanya');
console.log(student);

//2. Write code to remove the last two elements from this array: [['HTML', 'CSS','JavaScript', 'React', 'Node'] 

let lang=['HTML', 'CSS','JavaScript', 'React', 'Node'];

lang.splice(-2,2);

console.log(lang);

//3. Create two arrays and combine them using: Spread operator and concat() method 

let arr1=[1,2,3];
let arr2=[4,5,6];
let mixed1=[...arr1,...arr2];
console.log(mixed1);
let mixed2=arr1.concat(arr2);
console.log(mixed2);

//4. Write a for loop to print all elements of an array in reverse order without using the (reverse() method. 

let course=['HTML', 'CSS','JavaScript', 'React', 'Node'];
console.log(course.length);
//console.log(course.indexof(1));
for(let i=course.length-1;i>=0;i--)
{
console.log(course[i]);
}


// 5. Create an array of numbers and write code to: 
// • Add 100 at the end 
// • Add O at the beginning 
// • Remove the first element 
// • Print the final array 

let num=[1,2,3,4,5,6,7];

num.push(100);
console.log(num);
num.unshift(0);
console.log(num);
num.shift();
console.log(num);

//problem solving

// 1. Write a program that: 
// • Creates an array of 5 browser names 
// • Uses a for...of loop to find if 'Chrome' exists 
// • If found, print "Chrome browser found!" and stop the loop 


let browser=['chrome','ie','opera','firefox','chromium'];

console.log(browser.indexOf('ie'));
for(let user of browser)
{
     if(user==='chrome')
     {
        console.log('Chrome browser found!'); 
break; 

     }
 }
 //Create a function that takes an array of words and returns a sentence by joining them with spaces. Test with: (['I', 'love', 'JavaScript'] 


 let word=['i','love','javascript'];
 let sentence=word.join(" ");
 console.log(sentence);

//  3. Write a program that: 
// • Creates an array of employee data with mixed data types (name, age, salary, isActive) • Prints each element with its index using for...in loop 
// • Format: "Index 0: John" 


let text=['suryadivya',32,12000,true];

for(let user in text)
{
    console.log("Index " + user + ":" + text[user]);
}

// Create a shopping cart system:
// • Start with an empty array 
// • Add 3 items using push() 
// • Remove the last item 
// • Add an item at the beginning 
// • Join all items with commas and print as "Shopping List: item1, item2, item3" 


let arr=[];
arr.push('milk');
arr.push('soaps');
arr.push('kit');

arr.pop();
arr.unshift('coffee');
console.log(arr);
let text1=arr.join(",");

console.log(text1);


