//arrays

let arr = [1, 2, 3, 4, 5]; 
arr.splice(-1, 0, 'a'); 
console.log(arr);
console.log(arr.length); 

//splice
let fruits=['apple','banana','orange','kiwi','berries','pomo'];
let removed1=fruits.splice(1,1);//removes 1 element from 1st position
let removed=fruits.splice(-3,3);//removes last 3 elements
console.log(removed1);
console.log(removed);
console.log(fruits);

//Write code to replace 2 elements starting from index 1 with a single element 'replaced'. 

let veggies=['cucumber','bitter gaurd','botle guard','brinjal','carrot','potato'];

let add=veggies.splice(1,2,'onions');
console.log(add);
console.log(veggies);

//write output 
let nums=[10,20,30,40];
nums.splice(4,0,50);
console.log(nums);//[ 10, 20, 30, 40, 50 ]

//code writing scenarios:
//Given the array ['red', 'blue', 'green', 'yellow', 'purple'], write code to: 
//Remove 'green' using splice() 
//Show the removed element and the modified array 

let clr=['red', 'blue', 'green', 'yellow', 'purple'];
let remclr=clr.splice(2,1);
console.log(remclr);
console.log(clr);

//Create an array of weekdays and insert 'Weekend' between Friday and Saturday using splice(). 
 
let week=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

let add1=week.splice(5,0,'weekend');
console.log(add1);
console.log(week);

//3. Write code to replace the middle 3 elements of this array with 'MIDDLE': [1, 2, 3, 4, 5, 6, 7] 

let mid=[1, 2, 3, 4, 5, 6, 7];
let n=mid.splice(2,3,'middle');
console.log(n);
console.log(mid);
//4. Use splice() to: 
// Remove the first 2 elements from an array 
// Add 3 new elements at the beginning 
// Do both operations in a single splice() call 

let txt=['a','b','c','d','e','f','g'];
let rmv=txt.splice(0,2,'h','i','j');
console.log(rmv);
console.log(txt);

//5.Create a function insertAt(array, index, elements) that uses splice() to insert multiple elements at a specific index. 
// Shopping Cart Manager: 
// Create an array with 5 products
// Remove the product at index 2 
// Add 2 new products at that position 
// Remove the last product 
// Print the final cart 

let products=['cycle','brush','paste','cloths','toys'];
console.log(products);
let element=products.splice(2,1);
console.log(element);
console.log(products);
products.splice(2,0,'camera','laptop');
console.log(products);
products.splice(-1,1);
console.log(products);


// 2. Playlist Editor: 
// Start with an array of 6 song names 
// Remove songs from index 2 to 4 
// Add 3 new songs at index 2 
// Replace the first song with a new one 
// Show the playlist after each operation 

let songs=['tass','bass','cass','rass','tass','zass'];
songs.splice(2,3);
console.log(songs);
songs.splice(2,0,'dass','fass','lass');
console.log(songs);
songs.splice(0,1,'assa');
console.log(songs);//[ 'assa', 'bass', 'dass', 'fass', 'lass', 'zass' ]




















