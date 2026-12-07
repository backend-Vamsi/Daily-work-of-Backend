//Print numbers from 1 to 100.
console.log("Print numbers from 1 to 100.");
for(let i=1;i<=100;i++){
    console.log(i);
}
console.log("\n");

//Print numbers from 100 to 1.
console.log("Print numbers from 100 to 1.");
for(let j=100;j>=1;j--){
    console.log(j);
}
console.log("\n");

//print all even numbers upto n.
console.log("print all even numbers upto n.");
for(let k=1;k<=20;k++){
    if(k%2==0){
        console.log(k);
    }
}
console.log("\n");

//Another method here when n=2 and incremented as +2 it is printing even numbers 1 to 20.
console.log("Another method here when n=2 and incremented as +2 it is printing even numbers 1 to 20.");
for(let l=2;l<=20;l+=2){
    console.log(l);
}
console.log("\n");

//Print all odd numbers up to N.
console.log("Print all odd numbers up to N.");
for(let m=1;m<=20;m++){
    if(m%2!=0){
        console.log(m);
    }
}
console.log("\n");

//Another method here when n=1 and incremented as +2 it is printing odd numbers 1 to 20. 
console.log("Another method here when n=1 and incremented as +2 it is printing odd numbers 1 to 20.");
for(let n=1;n<=20;n+=2){
    console.log(n);
}
console.log("\n");

//sum of Natural Numbers upto n.
console.log("sum of Natural Numbers upto n.");
let sum=0;
for(let o=1;o<=10;o++){
    sum=sum+o;
}
console.log(sum);
console.log("\n");

//Print the multiplication table of a given number.
console.log("Print the multiplication table of a given number.");
let tablenumber=9;
for (let multiplier1=1;multiplier1<=10;multiplier1++){
    console.log(tablenumber,"*",multiplier1,"=",tablenumber*multiplier1);
}
console.log("\n");

//Print numbers from 1 to 10 using each of the three loop types (for, while and do-while).
//for loop
console.log("Print numbers from 1 to 10 using each of the three loop types (for, while and do-while).");
console.log("for loop");
for(let a=1;a<=10;a++){
    console.log(a);
}
console.log("\n");

//while loop
console.log("while loop");
let b=1;
while(b<=10){
    console.log(b);
    b++;
}
console.log("\n");

//do while loop
console.log("do while loop");
let c=1;
do{
    console.log(c);
    c++;
}
while(c<=10);
console.log("\n");

//Calculate the sum of all even numbers up to N.
console.log("Calculate the sum of all even numbers up to N.");
let sumof=0;
for(let even=2;even<=20;even++){
    if(even%2==0){
        sumof=sumof+even;
    }
}console.log(sumof);
console.log("\n");

//Calculate the sum of all odd numbers up to N.
console.log("Calculate the sum of all odd numbers up to N.");
let sumofodd=0;
for(let odd=2;odd<=20;odd++){
    if(odd%2!=0){
        sumofodd=sumofodd+odd;
    }
}console.log(sumofodd);
console.log("\n");


//Count the total number of integers between 1 and N.
console.log("Count the total number of integers between 1 and N.");
let count=0;
for(let integer=-10;integer<=20;integer++){
    count+=1;
}console.log(count);
console.log("\n");

//Print numbers divisible by both 3 and 5 within a given range.
console.log("Print numbers divisible by both 3 and 5 within a given range.");
for(let divisible=1;divisible<=30;divisible++){
    if(divisible%3==0 && divisible%5==0){
        console.log(divisible);
    }
}console.log("\n");

//Find the square of numbers from 1 to N.
console.log("Find the square of numbers from 1 to N.");
for(let number=1;number<=10;number++){
    let squares=number*number;
    console.log(squares);
}console.log("\n");

//Print the multiplication tables from 1 to 10.
console.log("Print the multiplication tables from 1 to 10.");
for (let tableNumber = 1; tableNumber <= 10; tableNumber++) {
  for (let multiplier = 1; multiplier <= 10; multiplier++) {
    const product = tableNumber * multiplier;
    console.log(tableNumber+"*"+multiplier+"="+product);
  }
  console.log("\n");
}


//using break statement for the for loop
console.log("Using break statement for the for loop");
arr=[1,2,3,4,5,6];
target=5;
for(let index=0;index< arr.length;index++){
    if(arr[index]===target){
        console.log("found " +target + " at position "+ index);
        break;
    }
}

//using continue statement for the for loop
console.log("Using continue statement for the for loop");
for (let num = 1; num <= 6; num++) {
  if (num % 2 === 0) {
    continue; // Skips 2, 4, and 6
  }
  console.log(num); // Only prints 1, 3, 5
}console.log("\n");

//Check whether a given character is an alphabet, number or special character.
console.log("Check whether a given character is an alphabet, number or special character.");
const char="@";
if((char>="a" && char<="z")||(char>="A" && char<="Z")){
    console.log(char+"is an Aplhabet");
}else if(char>="0" && char<="9"){
    console.log(char+"is a digit");
}else{
    console.log(char+"is a Special Character");
}console.log("\n");

//Bitwise Operators
console.log("A Number is even or odd using Bitwise operator");
let p=7;
if((p&1)==1){
    console.log(p+"is a odd number");
}else{
    console.log(p+"is an even number");
}console.log("\n");

//shify operators in Bitwise operators
console.log("shift operators");
console.log(6<<1);
console.log(6>>1);
console.log(6>>>1);
console.log("\n");

//swapping two numbers without using another variable.
console.log("Swapping two numbers without using Third Variable");
let w=5;
let x=8;
w=w^x;
x=w^x;
w=w^x;
console.log(w,x);