console.log("Start");
setTimeout(()=>{
    console.log("TimeOut (Macrotask)");
},0);
Promise.resolve().then(()=>{
    console.log("Promise (Microtask)");
})
console.log("End");
console.log("\n");

//The Call Stack (Synchronous / One at a time)
console.log("The Call Stack (Synchronous / One at a time)");
function hello(){
    console.log("Hello Vamsi");
}
hello();
console.log("Start");
console.log("End");
console.log("\n");

// Macrotasks (setTimeout)
console.log("Macrotasks (setTimeout)");
console.log("First");
setTimeout(()=>{
    console.log("Inside Macrotask");
},0);
console.log("last");
console.log("\n");

//Microtasks vs. Macrotasks (Promise vs. setTimeout)
console.log("Microtasks vs. Macrotasks (Promise vs. setTimeout)");
setTimeout(()=>{
    console.log("Macrotask Queue (SetTimeout)");
},0);
Promise.resolve().then(()=>{
    console.log("Microtask Queue(Promises)");
});
console.log("Normal code(Call Stack)");
console.log("\n");

//Multiple Tasks in Each Queue (FIFO Rule)
console.log("Multiple Tasks in Each Queue (FIFO Rule)");
setTimeout(()=> console.log("First Timeout"));
setTimeout(()=> console.log("Second Timeout"));

Promise.resolve().then(()=> console.log("First Promise"));
Promise.resolve().then(()=> console.log("Second Promise"));
console.log("Normal Call Stack");
console.log("\n");

//How async / await Works
console.log("How async / await Works");
async function fetchdata(){
    console.log("Inside synchronous function (Before await)");
    await Promise.resolve();
    console.log("After await (Moved to the microtask Queue)");
    setTimeout(()=> console.log("Macrostack Queue"),0);
}
console.log("Start");
fetchdata();
console.log("End");
console.log("\n");

//A Microtask Inside a Microtask (The "Clear Everything" Rule)
console.log("A Microtask Inside a Microtask (The Clear Everything Rule)");
setTimeout(()=>{
    console.log("MacroTask");
},0);

 Promise.resolve().then(()=>{
    console.log("Outer Promise");
    Promise.resolve().then(()=>{
        console.log("Inner Promise");
    });
});
console.log("Normal call Stack");
console.log("\n");

//A Microtask Inside a Macrotask (The "One-by-One" Rule)
setTimeout(() => {
  console.log("1. First Timeout");
  Promise.resolve().then(() => {
    console.log("2. Promise inside First Timeout");
  });
}, 0);
setTimeout(() => {
  console.log("3. Second Timeout");
}, 0);

//practicing more examples on this
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");