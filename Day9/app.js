//Write a program to create a string and display its length.
console.log("create a string and display its length");
let s="Welcome to the string concept";
let len=s.length;
console.log("The Length of the string is:",len);
console.log("\n");

//Write a program to convert a string into uppercase and lowercase.
console.log("convert a string into uppercase and lowercase");
let string="Vamsi Reddy";
let uppercase=string.toUpperCase();
let lowercase=string.toLowerCase();
console.log("The UpperCase String is:",uppercase);
console.log("The LowerCase String is:",lowercase);
console.log("\n");

//removing extra spaces from a string using trim().
console.log("removing extra spaces from a string using trim()");
let str='       vamsi     ';
let s1=str.trim();
let ss=str.trimStart();
let se=str.trimEnd();
console.log("The Trim of The entire string is:",s1);
console.log("The Trim At the start of the string is:",ss);
console.log("The Trim at the end of the string is",se);
console.log("The Original String Length is:",str.length);
console.log("The Trimmed String Length is:",s1.length);
console.log("The trimStart Length is:",ss.length);
console.log("The trimEnd Length is",se.length);
console.log("\n");

//check whether a given string contains a specific word using includes()
console.log("check whether a given string contains a specific word using includes()");
function stringSearch(str){
    s=str.includes("Working");
}stringSearch("Vamsi is Working on the concepts of Java Scriprt");
console.log(s);
console.log("\n");

//reverse a string using functions in string.
console.log("reverse a string using functions in strings");
function reverse(str){
    return str.split("").reverse().join("");
}
const result=reverse("The string Reverse is:");
console.log(result);
console.log("\n");


//reverse a string without using functions
console.log("reverse a string without using functions");
let str1="Vamsi Reddy";
let reverse1 =str1.split("").reverse().join("");
console.log("The reversed string is:",reverse1);
console.log("\n");

//string Cocatenation
console.log("String Concatenation");
function concatenate(str1,str2){
   return str1+str2;
}
const output=concatenate("Vamsi","Reddy");
console.log(output);
console.log("\n");

//slice method for string 
console.log("slice method for string");
function slice(str){
     let a=str.slice(0,5);
     let b=str.slice(6,10);
     let c=str.slice(10);
     return [a,b,c];``
}
const [part1,part2,part3]=slice("Now I am Working on Slice method in Strings concept");
console.log("The Slice output is:",part1);
console.log("The Slice output is:",part2);
console.log("The Slice output is:",part3);
console.log("\n");

//replace,replace all in string
console.log("Using replace, replaceAll in strings");
function replace1(str2) {
  return str2.replace("Html","Javascript");
}   
function replaceall(str2) {
  return str2.replaceAll("mind","soul");
}
const place1 = replace1("I love Html and Html is easy");
console.log("replace output:",place1);
const place2 = replaceall("Peace of mind brings a calm mind");
console.log("replaceAll output:",place2);
console.log("\n");

//finding a character at specific index in string
console.log("finding a character at specific index in string");
function indexing(str) {
  let char1 = str.charAt(5);
  let char2 = str.charAt(9);
  return [char1, char2];
}
const [firstChar, secondChar] = indexing("Finding the character in string at a specific index");
console.log("Character at index 5:", firstChar);
console.log("Character at index 9:", secondChar);
console.log("\n");

//Create an array of five numbers and display all elements using a loop.
console.log("Create an array of five numbers and display all elements using a loop");
let a=[1,2,3,4,5];
console.log("Without using loop:",a);
console.log("Using loop");
for(let arr=0;arr<a.length;arr++){
    console.log(a[arr]);
}
console.log("\n");

//add and remove elements from an array using push(), pop(), shift(), and unshift().
console.log("add and remove elements from an array using push(), pop(), shift(), and unshift()");
let list =[1,2,3,4];
console.log("Initial list:",list);
list.push(5, 6);
console.log("After push(5, 6):",list);
list.pop();
console.log("After pop():",list);
list.unshift(1);
console.log("After unshiftWrite a program to find the sum of all numbers in an array(1):",list);
list.shift();
console.log("After shift():",list);
console.log("\n");

//find the sum of all numbers in an array
console.log("find the sum of all numbers in an array");
let arr=[1,34,56,778];
let sum=0;
for(let i=0;i<arr.length;i++){
    sum=sum+arr[i];
    console.log("The sum of the array ",sum);
}console.log("The sum of the array is:",sum);
console.log("\n");

//find all even numbers from an array using filter()
console.log("find all even numbers from an array using filter()");
let numbers=[1,2,34,5,9,6,8];
console.log(numbers.filter(x=>x%2===0));
console.log("\n");

//create a new array containing the squares of numbers using map()
console.log("create a new array containing the squares of numbers using map()");
let arr1=[1,2,3,4];
console.log("The array before containing squares is:",arr1);
console.log(arr1.map(x=>[x,x*x]));
console.log("\n");