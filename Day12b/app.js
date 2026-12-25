//create dynamic strings using template literals.
console.log("create dynamic strings using template literals");
const customer={
    name:"Vamsi",
    primeMember:false,
    location:"vijayawada"
};
const cart=[
    {item:"books",price:150,qty:2},
    {item:"watch",price:300,qty:1},
    {item:"earbuds",price:1500,qty:1},
];
const subtotal=cart.reduce((sum,product)=>sum +product.price *product.qty,0);
const deliveryFee=customer.primeMember? 0:99;
const total=subtotal+deliveryFee;
let orderReciept=`
customer=${customer.name},${customer.location}
status:${customer.primeMember?"Prime Memer(Free Delivery)":"Standard User"}

Items Purchased:
${cart
    .map(
        (product,index)=>
        `${index+1}.${product.item} (x${product.qty})-₹${product.price*product.qty}`
    )
    .join("\n")}
    subtotal: ₹${subtotal}
    Delivery Fee: ${deliveryFee===0?"FREE":`₹${deliveryFee}`}
    Grand Total:₹${total}
    Thank you for shopping with us,${customer.name}
`;
console.log(orderReciept);
console.log("\n");

//interpolate variables and expressions inside template literals.
console.log("interpolate variables and expressions inside template literals");
const studentName="Vamsi Reddy";
const course="Node.js";
const marksScored=90;
const totalMarks=100;
const bonusPoints=5;
const result=(score)=>(score>=90?"A+": score>=75?"A":"B");
const reportCard=`
STUDENT REPORT CARD
Name         :${studentName.toUpperCase()}
Course       :${course}
RawScore     :${marksScored}/${totalMarks}
Final Score  :${marksScored}+${bonusPoints}/${totalMarks}
Percentage   :${((marksScored+bonusPoints)/totalMarks)*100}
Grade        :${result(marksScored+bonusPoints)}
Result Status:${marksScored+bonusPoints>=40?"PASS":"FAIL"}
`;
console.log(reportCard);
console.log("\n");

//demonstrating global scope, function scope, and block scope
console.log("demonstrating global scope, function scope, and block scope");
console.log("Global Scope:");
const name="Vamsi";
function global(){
    console.log(`Welcome to global scope:${name}`);
}
if(true){
    console.log(`Happy to see you learning:${name}`);
}
global();
console.log("\n");
console.log(name);
console.log("function Scope:");
function calculateTotal(){
    const taxrate=0.18;
    let total=100+100*taxrate;
    console.log(`inside Function:${total}`);
}
calculateTotal();
console.log("\n");
console.log("Blocked Scope:");
if (true) {
  let blockLet = "I am block-scoped (let)";
  const blockConst = "I am also block-scoped (const)";
  var leakedVar = "I ignore block scope (var)";
  console.log(blockLet);
  console.log(blockConst);
}
console.log(leakedVar);
console.log("\n");

//demonstrate the scope differences between var, let, and const.
console.log("demonstrate the scope differences between var, let, and const");
console.log("BlockScope:");
function testBlockScope() {
  if (true) {
    var a = "I am var";
    let b = "I am let";
    const c = "I am const";
  }
console.log(a);
}testBlockScope();
console.log('\n');

console.log("for loop:var");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(`var loop: ${i}`), 10);
}console.log("for loop:let");
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(`let loop: ${j}`), 10);
}console.log("\n");

//Create a function inside another function and demonstrate how the inner function accesses outer function variables.
console.log("Create a function inside another function and demonstrate how the inner function accesses outer function variables");
function bankAccount(accountHolder, initialBalance) {
    let balance = initialBalance;
    const bankName = "Andhra State Bank";
    function checkBalance() {
    console.log(`[${bankName}] Account Holder: ${accountHolder} | Balance: ₹${balance}`);
  }
  function deposit(amount) {
    balance += amount; 
    console.log(`Deposited ₹${amount}. New Balance: ₹${balance}`);
  }
   checkBalance();
  deposit(1500);
  checkBalance();
}
bankAccount("Vamsi",500000000000);
console.log("\n");

//check invalid numeric values using Number.isNaN().
console.log("check invalid numeric values using Number.isNaN()");
console.log(Number.isNaN(NaN));
console.log(Number.isNaN(0/0));
console.log(Number.isNaN(Number("abc")));
console.log(Number.isNaN("hello"));
console.log(Number.isNaN(undefined));
console.log(Number.isNaN(42));
console.log("\n");

//Create a JavaScript object and convert it into a JSON string using JSON.stringify().
console.log("Create a JavaScript object and convert it into a JSON string using JSON.stringify()");
const student={
    name:"Vamsi Reddy",
    age:21,
    course:"JavaScript",
    department:"cse"
};
const convertObject=JSON.stringify(student);
console.log("The Object Converted to string is:",convertObject);
console.log("\n");

//Convert a JSON string back into a JavaScript object using JSON.parse().
console.log("Convert a JSON string back into a JavaScript object using JSON.parse()");
const emp={
    empName:"Viswanath",
    age:22,
    salary:50000,
    role:"Backend Developer"
};
const objectTostring=JSON.stringify(emp);
console.log("The Object is converted to string:",objectTostring);
const stringToobject=JSON.parse(objectTostring);
console.log("The String is converted to string:",stringToobject);

//Write a program to demonstrate closures by maintaining a counter using an inner function.
console.log("Write a program to demonstrate closures by maintaining a counter using an inner function");
function createCounter(n){
    let count=0;
    return function(){
        for(let i=0;i<n;i++){
             count++;
        console.log("Current count:",count);
        }
       
    };
}
const counter=createCounter(3);
counter();
console.log("\n");