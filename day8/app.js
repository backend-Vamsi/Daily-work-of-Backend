//Write a function that accepts another function as an argument and executes it.
console.log("Write a function that accepts another function as an argument");
function greet(){
    console.log("Hi,VS Code");
}function callback(fn){
    fn();
}callback(greet);
console.log("\n");

//Create a calculator using Higher-Order Functions to perform addition, subtraction, multiplication, and division.
console.log("Create a calculator using Higher-Order Functions to perform addition, subtraction, multiplication, and division.");
const add=(a,b)=>a+b;
const sub=(a,b)=>a-b;
const mul=(a,b)=>a*b;
const div=(a,b)=>(b===0 ?"cannot divide by zero":a/b);
function calculator(num1,num2,operation){
    return operation(num1,num2);
}
console.log("Addition:",calculator(12,4,add));
console.log("Subtraction:",calculator(123,64,sub));
console.log("Multiplication:",calculator(12,3,mul));
console.log("Division:",calculator(12,4,div));
console.log("\n");

//Arrow Function to add two numbers
console.log("Arrow Function to add two numbers");
const add1=(a,b)=>a+b;
console.log("Arrow function:",add(20,30));
console.log("\n");


//Arrow Function to print power of a given number
console.log("Arrow Function to print the power of a given number");
const pow=(a,b)=>a**b;
console.log("Arrow function:",pow(2,3));
console.log("\n");

//Write an Anonymous Function to add two numbers and display the result.
console.log("Anonymous Function to add two numbers and display the result.");
const anonymous=function(a,b){
    console.log("The Anonymous Function sum is:",a+b);
};
anonymous(12,8);
console.log("\n");

//Write an IIFE to calculate and display the sum of two numbers.
console.log("Write an IIFE to calculate and display the sum of two numbers");
(function(a,b){
    let sum=a+b;
    console.log("The IIFE Sum is:",sum);
})(10,15);
console.log("\n");

//Write a function that returns another function and demonstrate closures.
console.log("Write a function that returns another function and demonstrate closures");
function counter(){
    let count=0;
    return function(){
        count++;
        console.log("Current Count",count);
    };
}
const counter1=counter();
counter1();
counter1();
counter1(); 
console.log("\n"); 

//Write a program to demonstrate Lexical Scope by accessing an outer function variable inside an inner function.
console.log("Lexical Scope by accessing an outer function variable inside an inner function");
function outerscope(){
    let outermessage="I am from the outer scope";
    function innerscope(){
        console.log(outerscope);
    }innerscope();
}outerscope();
console.log("\n");

//closure and lexical scope
function createBankAccount(initialBalance){
    let balance=initialBalance;
    return{
        deposit: function(amount){
            balance+=amount;
            console.log("Deposit Amount",amount,"| New balance:",balance);
        },
        withdraw: function(amount){
            if(amount>balance){
                console.log("Insufficient Funds");
            }else{
                console.log("Withdrawn Amount:",amount,"| New balance:",balance);
            }
        },
        checkBalance: function(){
            console.log("Current balance:",balance);
        }
    };
}
const myAccount=createBankAccount(10000);
myAccount.deposit(5000);
myAccount.withdraw(2000);
myAccount.withdraw(20000);
myAccount.checkBalance();
console.log("\n");

//Greeting generator using Arrow function
console.log("Dynamic Greeting generator using Arrow function");
const createGreeter = (greetingWord) => (name) => `${greetingWord}, ${name}!`;
const sayNamaste = createGreeter("Namaste");
const sayHi = createGreeter("Hi");
console.log(sayNamaste("vamsi")); 
console.log(sayHi("viswa"));     
