let roll = 0;
let attempts = 0;
while (roll !== 3) {
  roll = Math.floor(Math.random() * 6) + 1;
  attempts++;
  console.log(roll);
}
console.log(`Rolled a 3 after ${attempts} attempts!`);
console.log("\n");

// Write a program that performs an asynchronous operation and displays "Operation Finished" using the finally block, regardless of success or failure.
let isLoading = false;
function UserProfile(Internet) {
    console.log(" Write a program that performs an asynchronous operation and displays Operation Finished using the finally block, regardless of success or failure");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Internet ? resolve("Profile: vamsi ") : reject("No internet connection");
    }, 500);
  });
}
async function Button(Internet) {
  isLoading = true;
  console.log("Spinner ON: Loading profile...");
  try {
    const profile = await UserProfile(Internet);
    console.log("Screen shows ->", profile);
  } catch (error) {
    console.log("Screen shows Error ->", error);
  } finally {
    isLoading = false;
    console.log("Spinner OFF: Operation Finished");
  }console.log("\n");
}


//Create an async function that calls another async function and returns its result.
async function getScore(){
    console.log("Creating an async function that calls another async function and returns its result");
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(95);
        },1000);
    });
}
async function displayFinalscore(){
    const score= await getScore();
    return `Final Score: ${score}`;
}
async function main(){
    const result= await displayFinalscore();
    console.log(result);
    console.log("\n");
}


//Write a program to demonstrate the difference between sequential and parallel execution of asynchronous tasks.
console.log("demonstrate the difference between sequential and parallel execution of asynchronous tasks");
function delayTask(taskName,ms){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(`${taskName}: Finished`);
        },ms);
    });
}
async function runSequentially(){
    console.log("-----Sequential ------");
    console.time("Sequential Time");
    const result1=await delayTask("Task1",2000);
    console.log(result1);
    const result2=await delayTask("Task2",2000);
    console.log(result2);
    console.timeEnd("Sequential Time");
}
async function runParallel(){
    console.log("-----Parallel-----");
    console.time("Parallel Time");
    const[result1,result2]=await Promise.all([
        delayTask("Task1",2000),
        delayTask("Task2",2000),
    ]);
    console.log(result1);
    console.log(result2);
    console.timeEnd("Parallel Time");
}
async function main1(){
    await Button(true);
    await main();
    await runSequentially();
    await runParallel();
}
await main1();

//Create an async function that performs three asynchronous operations and handles errors if any operation fails.
console.log("Create an async function that performs three asynchronous operations and handles errors if any operation fails");
async function runThreeSequentially() {
  try {
    const res1 = await performTask("Operation 1", 1000, false);
    console.log(res1);

    const res2 = await performTask("Operation 2", 1000, true); 
    console.log(res2);

    const res3 = await performTask("Operation 3", 1000, false);
    console.log(res3);
  } catch (error) {
    console.error("Stopped due to error:", error.message);
  }
}runThreeSequentially();
