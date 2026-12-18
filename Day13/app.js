//Create a private variable using closures and access it through inner functions
console.log("Create a private variable using closures and access it through inner functions");
function securityVault(){
    let secretCode="Vamsi-123";
    return{
        getcode:function(){
            return `Secret Code ${secretCode}`;
        },
        updatecode:function(newcode){
            secretCode=newcode;
            console.log("The secret code is Succesffully updated");
        }
    };
}
let myVault=securityVault();
console.log(myVault.getcode());
myVault.updatecode("Vissu-123");
console.log("New",myVault.getcode());
console.log(myVault.secretCode);
console.log("\n");

//Create two JavaScript files and export and import functions using CommonJS (require and module.exports).
console.log("Creating two JavaScript files and export and import functions using CommonJS (require and module.exports)");
import {createRequire}from"node:module";
const require=createRequire(import.meta.url);
const math= require("./mathCommon.cjs");
console.log("Addition:",math.add(10,4));
console.log("Multiplication:",math.multiply(4,5));
console.log("\n");

//Create two JavaScript files and export and import functions using ES Modules (import and export).
console.log("Create two JavaScript files and export and import functions using ES Modules (import and export)");
// Import from your existing mathUtils.js
import {mul,addi,sub as minus}from "./mathUtils.js"
console.log("ADD:",addi(10,5));
console.log("SUB:",minus(10,5));
console.log("MUL:",mul(10,5));
console.log("\n");

//Practice importing and exporting multiple functions and variables using CommonJS and ES Modules.
console.log("Practice importing and exporting multiple functions and variables using CommonJS and ES Modules");
import common from "./commonUtils.cjs";
console.log("Name:",common.name);
console.log("Age:",common.age);
console.log(common.greet("Vamsi"));
console.log("Addition:",common.add1(20,30));
console.log("Multiplication:",common.mult(20,4));
import {
    college,course,welcome,subtract,div
}from "./esUtils.js";
console.log("College:",college);
console.log("Course:",course);
console.log(welcome("Vamsi"));
console.log("Subtraction:",subtract(100,6));
console.log("Divide:",div(30,5));
console.log("\n");

//create a function that accepts another function as an argument and executes it as a callback.
console.log("creating a function that accepts another function as an argument and executes it as a callback");
function sayGoodbye(){ 
    console.log("goodbye,Have a nice day");
}
function greetuser(name,callback){
    console.log("HI",name);
    callback();
}
greetuser("Vamsi",sayGoodbye);
console.log("\n");

//Create a calculator that performs addition, subtraction, multiplication, and division using callback functions.
console.log("Create a calculator that performs addition, subtraction, multiplication, and division using callback functions");
const addition=(a,b)=>a+b;
const subtraction=(a,b)=>a-b;
const multiplication=(a,b)=>a*b;
const division=(a,b)=>(b!==0? a/b : "cannot divide by zero");
function calculate(num1,num2,operationCallback){
    let result=operationCallback(num1,num2);
    console.log("Result:",result);
}
calculate(20,5,addition);
calculate(30,7,subtraction);
calculate(20,5,multiplication);
calculate(6,2,division);
console.log("\n");

//Write a program to display a message after 3 seconds using setTimeout().
function Time(){
    console.log("displaying a message after 3 seconds using setTimeout()");
    setTimeout(()=>{
        console.log("Message print after 3 seconds");
    },3000);
}Time();

//display multiple messages using different setTimeout() delays and observe their execution order.
function Interval(){
    console.log("Displaying multiple messages using different setTimeout() delays and observe their execution order");
    setTimeout(()=>{
        console.log("Message print after 3 seconds");
    },3000);
    setTimeout(()=>{
        console.log("Message print after 1 seconds");
    },1000);
    setTimeout(()=>{
        console.log("Message print after 2 seconds");
    },2000);
    setTimeout(()=>{
        console.log("Message print after 4 seconds");
    },4000);
    console.log("Program Ended");
}Interval();

console.log("\n");

//Create a program using setInterval() to display a counter every second.
function Counter(){
    console.log("Creating a program using setInterval() to display a counter every second");
    let count=1;
    let timer=setInterval(()=>{
        console.log("Counter:",count);
        count++;
    if(count>5){
        clearInterval(timer);
        console.log("Counter Stopped");
    }
},5000);
}Counter();
console.log("\n");

//Write a program to demonstrate the difference between synchronous and asynchronous execution.
function sync(){
console.log("demonstrate the difference between synchronous and asynchronous execution");
console.log("Step 1: Synchronous start");
setTimeout(()=>{
  console.log("Step 2: Asynchronous callback executed");
},0);
console.log("Step 3: Synchronous end");
}console.log("\n");

//Create an order processing system using callbacks to complete order placement, payment, and delivery confirmation.
function System(){
console.log("Create an order processing system using callbacks to complete order placement, payment, and delivery confirmation");
function placeOrder(item,callback){
      console.log(`1. Order placed for: ${item}`);
      callback();
}
function processPayment(amount,callback){
      console.log(`2.Payment of Amount: ${amount}`);
      callback();

}
function confirmDelivery(address){
      console.log(`3.Order out for delivery to: ${address}`);
}
placeOrder("Mechanical Keyboard",()=>{
        confirmDelivery("Kanuru,Vijayawada");
    });
}
System();
console.log("\n");

//demonstrate nested callbacks by retrieving user details, orders, and payment information.
console.log("demonstrate nested callbacks by retrieving user details, orders, and payment information");
function getUser(userId, callback) {
  console.log("1. Fetched User Details...");
  callback({ id: userId, name: "Vamsi" });
}

function getOrders(user, callback) {
  console.log(`2. Fetched Orders for ${user.name}...`);
  callback(["ORD-101", "ORD-102"]);
}

function getPaymentInfo(orderId, callback) {
  console.log(`3. Fetched Payment Info for ${orderId}...`);
  callback({ status: "Paid", method: "UPI", amount: 1450 });
}
getUser(101, (user) => {
  getOrders(user, (orders) => {
    getPaymentInfo(orders[0], (payment) => {
      console.log("Final Summary:", user.name, "| Order:", orders[0], "| Payment:", payment);
    });
  });
});
console.log("\n");

//Create a program to demonstrate callback hell using multiple nested asynchronous operations.
console.log("Create a program to demonstrate callback hell using multiple nested asynchronous operations");
setTimeout(() => {
  console.log("Step 1: Verify Login Credentials");
  setTimeout(() => {
    console.log("Step 2: Fetch User Profile");
    setTimeout(() => {
      console.log("Step 3: Check User Permissions");
      setTimeout(() => {
        console.log("Step 4: Load Notifications");
        setTimeout(() => {
          console.log("Step 5: Render Dashboard (Callback Hell!)");
        }, 500);
      }, 500);
    }, 500);
  }, 500);
}, 500);
console.log("\n");