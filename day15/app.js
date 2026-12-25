//Write a program to demonstrate error handling using try...catch.
console.log("Write a program to demonstrate error handling using try...catch");
function divideNumbers(a,b){
    console.log(`Attempting to divide ${a} by ${b}`);
    try{
        if(typeof a!=="numbers" || typeof b!=="numbers"){
            throw new TypeError("Both Arguments must be numbers");
        }
        if(b===0){
            throw new Error("Division by zero is not allowed");
        }
        const result=a/b;
        console.log("Result:",result);
    }
    catch(error){
        console.error(`Caught ${error.name}: ${error.message}`);
    }
    finally{
        console.log("Calculation Attempt Finished");
    }
}
divideNumbers(10,5);
divideNumbers(10,0);
divideNumbers(10,"five")
console.log("\n");

//Write a program to demonstrate the execution of finally whether an error occurs or not.
console.log("Write a program to demonstrate the execution of finally whether an error occurs or not");
try {
  console.log("Trying...");
  throw new Error("Oops!");
} catch (err) {
  console.log("Caught:", err.message);
} finally {
  console.log("I ALWAYS run.");
}
console.log("\n");

//Create a program to throw custom errors using the throw statement.
console.log("Create a program to throw custom errors using the throw statement");
try {
  let age = -5;
  if (age < 0) {
    throw new Error("Age cannot be negative");
  }
} catch (err) {
  console.log("Error:", err.message);
}
console.log("\n");

//Write a program to handle a rejected Promise using async/await and try...catch.
console.log("Handling a rejected Promise using async/await and try...catch");
async function checkData() {
  try {
    let data = await Promise.reject("Server failed"); 
  } catch (err) {
    console.log("Caught async error:", err);
  }  
}
checkData();
console.log("\n");

//Create a program to handle errors in multiple asynchronous operations using Promises.
console.log("Create a program to handle errors in multiple asynchronous operations using Promises");
async function runTasks() {
  try {
    let task1 = Promise.resolve("Task 1 done");
    let task2 = Promise.reject("Task 2 failed");

    let results = await Promise.all([task1, task2]);
    console.log(results);
  } catch (err) {
    console.log("Stopped because:", err);
  }
}
runTasks();
console.log("\n");

// Write an asynchronous function using async and await that waits for 3 seconds and then prints "Task Completed"
console.log(" Write an asynchronous function using async and await that waits for 3 seconds and then prints Task Completed");
async function runTask() {
  console.log("Waiting...");
  await new Promise(resolve => setTimeout(resolve, 3000));
  console.log("Task Completed");
}
runTask();
console.log("\n");

//Create a function that returns a Promise with a user name. Use async/await to retrieve and display the name
console.log("Create a function that returns a Promise with a user name. Use async/await to retrieve and display the name");
function getUsername(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Vamsi");
        },4000);
    });
}
async function showUser(){
    const name=await getUsername();
    console.log("Username:",name);
}
showUser();
console.log("\n");

//Write a program to execute two asynchronous tasks sequentially using async/await.
console.log("Write a program to execute two asynchronous tasks sequentially using async/await");
function delayTask(Taskname,ms){
    return new Promise(resolve => {
    setTimeout(() => {
      console.log(`${Taskname} finished`);
      resolve();
    }, ms);
  });
}
async function runSequentially(){
    console.log("Starting ....");
    await delayTask("Task1",2000);
    await delayTask("Task2",1000);
    console.log("All Tasks Done");
}
runSequentially();

//Create two asynchronous functions and execute them in parallel. Display their results after both tasks are completed.
console.log("Creating two asynchronous functions and execute them in parallel. Display their results after both tasks are completed");
async function getUser(){
    await new Promise(resolve=>setTimeout(resolve,2000));
    return "Vamsi";
}
async function getScore(){
    await new Promise(resolve=>setTimeout(resolve,1000));
    return 90;
}
async function showResults(){
    console.log("Fetching Data");
    const[user,score]=await Promise.all([getUser(),getScore()]);
    console.log(`User: ${user}, Score: ${score}`);
}
showResults();

// Write an async function that returns a value and handle the returned Promise using .then().
console.log(" Write an async function that returns a value and handle the returned Promise using .then()");
async function getGreeting() {
  return "Hello Vamsi";
}
getGreeting().then(message => {
  console.log(message); 
});

//Create an async function that throws an error and handle it using try...catch.
console.log("Create an async function that throws an error and handle it using try...catch");
async function checkAge(age){
    if(age<18){
        throw new Error("You must have 18 years");
    }
    return "Access Granted";
}
async function run(){
    try{
        const result=await checkAge(15);
        console.log(result);
    }
    catch(err){
        console.log("Error Caught:",err.message);
    }
}
run();