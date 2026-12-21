//Write a program to handle errors using callbacks and demonstrate the error-first callback pattern.
console.log("Handle errors using callbacks and demonstrate the error-first callback pattern.");
function divideNumbers(a,b,callback){
    if(b===0){
        callback(new Error("Divivsion By Zero is not allowed"),null);
    }else{
        callback(null,a/b);
    }
}
divideNumbers(50,5,(err,result)=>{
    if(err){
        console.error("Error:",err.message);
        return;
    }
    console.log("Successful Result:",result);
});
divideNumbers(50,0,(err,result)=>{
    if(err){
        console.error("Caution Error",err.message);
        return;
    }
    console.log("Successsful result:",result);
});

//Create a file-reading example using Node.js callback-based File System methods.
console.log("Creating a file-reading example using Node.js callback-based File System methods.");
import fs from "fs";
 fs.readFile("./new.txt","utf8",(err,data)=>{
    if(err){
        console.error("File read Error:",err.message);
        return;
    }
    console.log("File content:",data);
 });
 console.log("\n");

 //Write a program to execute multiple asynchronous operations and observe their execution order.
console.log("Execute multiple asynchronous operations and observe their execution order");
setTimeout(()=>{
    console.log("Async Timer (1000ms) Finished");
    console.log("\n");
},1000);
setTimeout(()=>{
    console.log("Async Timer 0ms Finished");
    console.log("\n");
},0);
fs.readFile("./new.txt","utf8",(err,data)=>{
    if(!err){
        console.log("Async File Finished");
        console.log("\n");
    }
});
console.log("Synchronous End");

//create a class with a constructor and methods, then create an object using the new keyword and access its properties and methods.
console.log("create a class with a constructor and methods, then create an object using the new keyword and access its properties and methods");
class Car{
    constructor(brand,model,year){
        this.brand=brand;
        this.model=model;
        this.year=year;
        this.Running=false;
    }
    StartEngine(){
        this.Running=true;
        console.log(`${this.brand} ${this.model} Engine Started`);
    }
    getCardetails(){
        return `${this.year} ${this.brand} ${this.model}`;
    }
}
const myCar=new Car("Tata","Nexon",2025);
console.log("Brand:",myCar.brand);
console.log("Is Running:",myCar.Running);
console.log(myCar.getCardetails());
myCar.StartEngine();
console.log("Is Running:",myCar.Running);
console.log("\n");

//Create a Student class with properties like name, age, and marks. Create multiple objects and define a method to display each student's details.
console.log("Creating a Student class with properties like name, age, and marks. Create multiple objects and define a method to display each student's details.");
class Student{
    constructor(name,age,marks){
        this.name=name;
        this.age=age;
        this.marks=marks;
    }
    displayDetails(){
        return`Name: ${this.name} | Age: ${this.age} | Marks: ${this.marks}`;
    }
}
const student1=new Student("Vamsi",21,90);
const student2=new Student("Viswa",22,85);
const student3=new Student("Tarun",25,80);
console.log(student1.displayDetails());
console.log(student2.displayDetails());
console.log(student3.displayDetails());
console.log("\n");

//Write a program to create a Promise that resolves after 3 seconds.
console.log("creatin a Promise that resolves after 3 seconds");
const delayedPromise=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("The Promise resolving is:");
        resolve("success 3 seconds have Passed");
    },3000);
});
delayedPromise.then((message)=>{
    console.log(message);
})
console.log("\n");

//Create a Promise that resolves when a task is completed and rejects when a task fails.
console.log("Creating a Promise that resolves when a task is completed and rejects when a task fails");
function performTask(Completed){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(Completed){
                resolve("Task Completed Successfully");
            }else{
                reject("Task Failed Something went wwrong");
            }
        },4000);
    });
}
performTask(true)
.then((successMessage)=>{
    console.log("Result:",successMessage);
})
.catch((errorMessage)=>{
    console.error("Error:",errorMessage);
})
.finally(()=>{
    console.log("task Attempted Successfully");
});
console.log("\n");

//Write a program to handle a resolved Promise using .then().
console.log("handling a resolved Promise using .then()");
const getUser=new Promise((resolve)=>{
    setTimeout(()=>{
        const user={id:503,name:"Vamsi"};
        resolve(user);
    },5000);
});
getUser.then((data)=>{
    console.log("Promise Resolved");
    console.log(`Welcome, ${data.name} (ID: ${data.id})`);
});
console.log("\n");

//Create a Promise and handle its rejection using .catch().
console.log("Creating a Promise and handle its rejection using .catch()");
const downloadFile=new Promise((resolve,reject)=>{
    const fileExist=false;
    setTimeout(()=>{
        if(fileExist){
            resolve("File Downloaded Successfully");
        }else{
            reject(new Error("404:File not Found on the server"));
        }
    },6000);
});
downloadFile
.then((message)=>{
    console.log(message);
})
.catch((error)=>{
    console.error("Download Failed:",error.message);
});
console.log("\n");

//Write a program to demonstrate the execution of .finally() after a Promise is settled.
console.log("demonstrate the execution of .finally() after a Promise is settled");
function fetchdata(ServerOnline){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(ServerOnline){
                resolve("Data Fetched Successfully");
            }else{
                reject("Server Connection Failed");
            }
        },7000);
    });
}
fetchdata(true)
.then((data)=>{
    console.log("Success:",data);
})
.catch((error)=>{
    console.error("Error:",error);
})
.finally(()=>{
    console.log("Loading Spinner OFF. (cleanup Complete)");
})
console.log("\n");

//Create a Promise chain to perform multiple operations sequentially.
console.log("Creating a Promise chain to perform multiple operations sequentially");
function loginUser(username){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(!username){
                reject("Login With the Username");
            }else{
                console.log(`Logged in as: ${username}`);
                resolve({userId:503, username:username});
            }
        },8000);
    });
}
function getUserOrders(user){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log(`Fetched orders for User ID: ${user.userId}`);
            resolve(["Laptop","Mechanical Keyboard"]);
        },8000);
    });
}
function calculateBill(orders){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log(`Calculating Bill for: ${orders.join(",")}`);
            resolve("₹75,000")
        },8000);
    });
}
loginUser("Vamsi")
.then((user)=>{
    return getUserOrders(user);
})
.then((orders)=>{
    return calculateBill(orders);
})
.then((totalAmount)=>{
    console.log(`Final Bill ready: ${totalAmount}`);
})
.catch((error)=>{
    console.error("Chain Stoipped due to error:",error);
})
.finally(()=>{
    console.log("Order Processing Finished");
})

//Write a program to pass the result of one Promise to the next Promise using chaining.
console.log("Write a program to pass the result of one Promise to the next Promise using chaining");
function getInitialValue(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("Initial Value:10");
            resolve(10);
        },9000);
    });
}
function doubledNumbner(num){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const doubled=num*2;
            console.log(`Doubled Number ${num} -> ${doubled}`);
            resolve(doubled);
        },9000);
    });
}
getInitialValue()
.then((result1)=>{
    return doubledNumbner(result1);
})
.then((result2)=>{
    const added =result2+5;
    console.log(`Added 5 to ${result2} - > ${added}`);
    return added;
})
.then((finalresult)=>{
    console.log(`Final Output: ${finalresult}`);
})
.catch((error)=>{
    console.error("Error in cahin:",error);
})
console.log("\n");