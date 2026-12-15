//Create a student object containing name, age, marks, and grade, and display all its properties.
console.log("Creating a student object containing name, age, marks, and grade, and display all its properties");
const student = {
  name: "Vamsi",
  age: 21,
  marks: 88,
  grade: "A"
};
console.log(student);
console.log("\n");
console.log("using for loop");
for (let key in student) {
  console.log(key,":" ,student[key]);
}console.log("\n");
console.log("Display student data using Table")
console.table(student);

//Create an employee object containing name, department, and salary. Add a new property, update the salary, and display the updated object
console.log("Creating an employee object containing name, department, and salary. Add a new property, update the salary, and display the updated object");
let employee ={
    name:"vamsi",
    department:"Engineering",
    salary:75000
};
console.log("Before Adding:",employee); 
console.log("\n");
employee.designation="Backend Developer";
employee.salary=85000;
console.log("After Adding:",employee);
console.log("\n");
console.log("Table Format");
console.table(employee);
console.log("\n");

//Create a product object containing name, price, and quantity. Calculate and display the total product value.
console.log("Create a product object containing name, price, and quantity. Calculate and display the total product value.");
const product={
    name:"laptop",
    price:100000,
    quantity:2,
};
for(let key in product){
    console.log(key,":",product[key]);
}const Total=product.price*product.quantity;
console.log("The Total Cost of the Product:",Total);
console.log("\n");

//Create an object containing a method that displays a welcome message using this keyword.
console.log("Creating an object containing a method that displays a welcome message using this keyword");
const message={
    name:"vamsi",
    role:"Backend developer",
    welcome:function(){
        console.log("welcome",this.name,"My role is",this.role);
    }
};
message.welcome();
console.log("\n");

// Create a nested company object containing company details, department details, and employee information. Access and display the nested properties.
console.log("Creating a nested company object containing company details, department details, and employee information. Access and display the nested properties");
const company={
    name:"Digisphere_Tech",
    location:"vijayawada",
    department:{
        deptName:"Backend Team",
        manager:"Vamsi",
        employee:{
            id:503,
            empName:"Vamsi",
            role:"Backend Developer"
        },
    },
};
for(let key in company){
    console.log(key,":",company[key]);
}
console.log("\n");

//retrieve all keys, values, and key-value pairs from an object using Object.keys(), Object.values(), and Object.entries().
console.log("Retrieve all keys, values, and key-value pairs from an object using Object.keys(), Object.values(), and Object.entries()");
const stu={
    name:"Vamsi",
    age:21,
    course:"JavaScript"
};
const keys=Object.keys(stu);
const values=Object.values(stu);
const entries=Object.entries(stu);
console.log("Keys:",keys);
console.log("Values:",values);
console.log("Entries:",entries);
console.log("\n");

//Create an employee object and check whether the salary property exists using the in operator.
console.log("Creating an employee object and check whether the salary property exists using the in operator");
const emp={
    name:"Vamsi",
    department:"Backend Developer",
    salary:100000
}
let find="salary" in emp;
let notfind="salar" in emp;
console.log("Does Salary exists:",find);
console.log("Does Salary exists:",notfind);
console.log("\n");

//Create an array and an object, then use the instanceof operator to check their types.
console.log("Creating an array and an object, then use the instanceof operator to check their types");
const fruits=["Apple","Guava","Mango"];
const person={
    name:"vamsi",
    age:21,
};
console.log("if the fruits is an Array:",fruits instanceof Array);
console.log("if the fruits is an Object:",fruits instanceof Object);
console.log("if the Person is an Object:",person instanceof Object);
console.log("if the Person is an Array:",person instanceof Array);
console.log("\n");

//Create a student object and remove the marks property using the delete operator.
console.log("Create a student object and remove the marks property using the delete operator");
const student1={
    name:"Vamsi",
    age:21,
    Marks:90,
    Grade:"A"
};
console.log("Before Removing the Property:");
for(let key in student1){
    console.log(key,":",student1[key]);
}console.log("\n");
delete student1.age;
console.log("After Removing the Property:");
for(let key in student1){
    console.log(key,":",student1[key]);
}
console.log("\n");


//count the total number of properties in an object\
console.log("count the total number of properties in an object");
const stud = {
  name: "Vamsi",
  age: 21,
  course: "JavaScript",
  grade: "A"
};
const count=Object.keys(stud).length;
console.log("Total Properties:",count);
console.log("\n");

//Create two objects and merge them using the spread operator.
console.log("Creating two objects and merge them using the spread operator");
console.log("Before Combining: personalInfo");
const personalInfo = {
  name: "Vamsi",
  city: "Vijayawada"
};
const jobInfo = {
  role: "Backend Developer",
  salary: 65000
};for(let key in personalInfo){
    console.log(key,":",personalInfo[key]);
}
console.log("\n");
console.log("Before Combining: Job Info");
for(let key in jobInfo){
    console.log(key,":",jobInfo[key]);
}
console.log("\n");
console.log("After Combining: Personal Info with Join Info");
const employee1={...personalInfo,...jobInfo}
for(let key in employee1){
    console.log(key,":",employee1[key]);
}
console.log("\n");

//Create an object and extract its properties into variables using object destructuring
console.log("Creating an object and extract its properties into variables using object destructuring");
const details={
    name:"Vamsi",
    age:21,
    course:"JavaScript"
}
const {name,age,course}=details;
console.log("The destructed objects are:");
console.log(name);
console.log(age);
console.log(course);
console.log("\n");

//Create a user object with nested address details and display the city using optional chaining and a default value using ??.
console.log("Create a user object with nested address details and display the city using optional chaining and a default value using ??");
const user1={
    name:"vamsi",
    address:{
        city:"Vijayawada",
        state:"Andhra Pradesh"
    },
};
let user2={
    name:"viswa",
}

const city1=user1.address?.city ?? "City not found";
const city2=user2.address?.city ?? "City not found";
console.log(city1);
console.log(city2);
console.log("\n");