//Finding an Element in an array using find() method
console.log("Finding an Element in an array using find() method")
let arr=[1,2,3,4,5];
let a=arr.find(num =>num===3);
console.log("The element is at Position:",a);
console.log("\n");

//finding the largest and smallest number in an array
console.log("FInding the largest and smallest number in an array");
let array=[1,43,56,23,72];
let largest=Math.max(...array);
let smallest=Math.min(...array);
console.log("The Largest number is:",largest);
console.log("The Smallest number  is:",smallest);
console.log("\n");

//Increment and decrement operators: ++, --.
console.log("Increment and decrement operators: ++, --");
console.log("Post Increment");
let num=3;
let inc=num++;
console.log("Before:",num);
console.log("After:",inc);
console.log("\n");
console.log("Pre Increment");
let num1=5;
let pinc=++num1;
console.log("Before:",num1);
console.log("After:",pinc);
console.log("\n");  

// Postfix: returns original value, then decrements
console.log("Post Decrement");
let count = 10;
console.log("Before:",count); 
console.log("After:",count--);  
console.log("\n");
// Prefix: decrements first, then returns new value
console.log("pre decrement")
let score = 10;
console.log("Before:",score); 
console.log("After:",--score);   
console.log("\n");

//whether a number is even or odd using the ternary operator
console.log("whether a number is even or odd using the ternary operator.");
let number=20;
let even=number%2==0 ? "even number" : "odd number";
console.log(even);
console.log("\n");

//find the greater of two numbers using the ternary operator.
console.log("find the greater of two numbers using the ternary operator");
let n1=20;
let n2=30;
let greater=n1>n2 ? n1 : n2;
console.log(greater,"is greater number");
console.log("\n");

//demonstrate bitwise AND (&), OR (|), XOR (^), and NOT (~) operators.
console.log("demonstrate bitwise AND (&), OR (|), XOR (^), and NOT (~) operators");
let n3=5;
let n4=3;
console.log("The Bit-wise And:",n3 & n4);
console.log("The Bit-Wise Or:",n3 | n4);
console.log("The Bit-wise xor:",n3 ^ n4);
console.log("the Bit-Wise Not n3:",~n3);
console.log("The Bit-wise Not n4:",~n4);
console.log("\n");

//demonstrating left shift (<<) and right shift (>>)
console.log("demonstrate left shift (<<) and right shift (>>)");
console.log(7<<5);
console.log(3>>1);
console.log("\n");

//using the nullish coalescing (??) operator to assign a default value when a variable is null or undefined.
console.log("Write a program using the nullish coalescing (??) operator to assign a default value when a variable is null or undefined");
console.log("Handling null and undefined");
let userName=null;
let defaultText="vamsi";
let displayNAme=userName ?? defaultText;
console.log(displayNAme);
let myAge;
let age= myAge ?? 21;
console.log(age);
let itemCount=0;
let totalItems=itemCount ?? 10;
console.log(totalItems);
let customTitle="";
let titlePage=customTitle ?? "untitledPage";
console.log(titlePage);
console.log("\n");

//Create a nested object and access its properties safely using optional chaining (?.).
console.log("Create a nested object and access its properties safely using optional chaining (?.)");
const userProfile={
    id:503,
    userName:"vamsi",
    address:{
        city:"vijayawada",
    },
    hobbies:["reading","coding"],
    getStatus(){
        return "Active";
    }
};
const city=userProfile.address?.city;
console.log(city);
const firstHobby =userProfile.hobbies?.[0];
const missingSkill=userProfile.skill?.[0];
console.log(firstHobby);
console.log(missingSkill);
console.log(userProfile.getStatus?.());
console.log(userProfile.getRole?.());
const country=userProfile.address?.country ?? "India";
console.log(country);
console.log("\n");