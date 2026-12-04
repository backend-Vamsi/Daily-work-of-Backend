//typeof
a="vamsi";
console.log(typeof a);
b=21;
console.log(typeof b);
c=true;
console.log(typeof c);
d=0;
console.log(typeof d);

//logical operators
//AND Operator
let age=21;
let voteid=true;
if(age>=18 && voteid){
    console.log("He is eligible for vote");
}else{
    console.log("He is not eligible for vote");
}

//AND operator with conditional statements
let phonepay= false;
let debitcard=true;
let pin=true;
if(phonepay && pin){
    console.log("paid with phonepay");
}else if(debitcard && pin){
    console.log("Paid with Debit card");
}else{
    console.log("Paid with cash");
}

//OR Operator with conditional statements
let biometric=false;
let id=false;
if(biometric || id){
    console.log("Attendance is provided");
}else{
console.log("Absent");
}

//NOT Operator with conditional statements
let rain=false;
if(!rain){
    console.log("Childrens can play");
}else{
    console.log("It is raining");
}

//Number divisible by 3 and 5
let x = 20;
if(x%3==0 && x%5==0){
    console.log(x,"is divisible by 3 and 5");
}else{
    console.log(x,"is not divisible by 3 and 5");
}

//Vowels or consonant program
let word="z";
let vowels="a,e,i,o,u";
if(word==vowels){
    console.log(word,"is a vowel");
}else{
    console.log(word,"is a consonant");
}

//checking a number is positive or negative or zero
let m=0;
if(m>0){
    console.log(m,"is a positive number");
}else if(m<0){
    console.log(m,"is a negative number");
}else{
    console.log("zero");
}

//Biggest and Smallest among Three numbers
let i=25;
let j=43;
let k=27;
let biggest;
if(i>j && i>k){
    biggest=i;
}else if(j>i && j>k){
    biggest=j;
}else{
    biggest=k;
}
let smallest;
if(i<j && i<k){
    smallest=i;
}else if(j<i && j<k){
    smallest=j;
}else{
    smallest=k;
}
console.log(biggest,"is a bigger number among three numbers");
console.log(smallest,"is a smaller number among three numbers");

//Calculating student Grades based on marks
let mst=90;
let cv=80;
let i3=85;
let total=mst+cv+i3;
let average=total/3;
if(average>=90){
    console.log("A Grade");
}else if(average>=80){
    console.log("B Grade");
}else if(average>=70){
    console.log("C Grade");
}

//sample interest
let p=5000;
let r=4;
let t=2;
let si=(p*r*t)/100;
console.log(si);

//Swap two variables without using a third variable
let h= 10;
let f = 20
console.log("Before swap:h=",h,",f=",f);
[h,f] = [f,h];
console.log("After swap:h=",h,",f=",f);

//area and perimeter of a rectangle
let l=20;
let w=30;
area=l*w;
console.log(area);
perimeter=2*(l+w);
console.log(perimeter);

//Converting string to number
let price="100";
let pr=Number(price);
console.log(pr);
console.log(typeof pr);

//Leap year 
let year = 2028;
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " is a leap year.");
} else {
  console.log(year + " is NOT a leap year.");
}

//Check whether a number is divisible by 2, 3 or both.
let num=8;
if(num%2==0 && num%3==0){
    console.log(num,"is divisible by both 2 and 3");
}else if(num%2==0 || num%3==0){
    console.log(num,"is divisinle either 2 or 3");
}else{
    console.log(num,"is not divisible by either 2 or 3");
}

//Simple calculator program using switch statement 
let num1 = 20;
let num2 = 5;
let operator = "*"; 
let result;
switch (operator) {
  case "+":
    result = num1 + num2;
    console.log(num1 + " + " + num2 + " = " + result);
    break;

  case "-":
    result = num1 - num2;
    console.log(num1 + " - " + num2 + " = " + result);
    break;

  case "*":
    result = num1 * num2;
    console.log(num1 + " * " + num2 + " = " + result);
    break;

  case "/":
    if (num2 === 0) {
      console.log("Error: Cannot divide by zero!");
    } else {
      result = num1 / num2;
      console.log(num1 + " / " + num2 + " = " + result);
    }
    break;

  case "%":
    result = num1 % num2;
    console.log(num1 + " % " + num2 + " = " + result);
    break;

  default:
    console.log("Invalid operator! Please use +, -, *, /, or %.");
}
