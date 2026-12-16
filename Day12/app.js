//Write a program to extract elements from an array using array destructuring
console.log("Extracting elements from an array using array destructuring");
const colours=["red","green","blue","yellow","Pink"];
const[first,second]=colours;
console.log(first,second);
const[,,third]=colours;
console.log(third);
const[primary,secondary,...othercolours]=colours;
console.log("primary");
console.log(othercolours);
const shortlist=["orange"];
const [item1,item2="pink"]=shortlist;
console.log(item1,item2);
console.log("\n");

//Write a program to extract properties from an object using object destructuring
console.log("Extracting properties from an object using object destructuring");
const user = {
  id: 101,
  username: "Vamsi",
  email: "vamsi@gmail.com",
  role: "admin",
  address: {
    city: "Vijayawada",
    country: "India"
  }
};
const {username,email}=user;
console.log(username,"\n",email);
const{username:viswa}=user;
console.log(viswa);
const{theme="dark"}=user;
console.log(theme);
const {address:{city}}=user;
console.log(city);
const{id,...profileDetails}=user;
console.log(profileDetails);

//Write a program to merge two arrays using the spread operator.
console.log("Write a program to merge two arrays using the spread operator");
const frontend=["HTML","CSS","JS"];
const backend=["Node.js","Express","MongoDB"];
const fullstack=[...frontend,...backend];
console.log("fullstack");
const extendedstack=["Git",...frontend,"Github",...backend];
console.log(extendedstack);
const num1=[1,2,3];
const num2=[3,4];
const unique=[...new Set([...num1,...num2])];
console.log(unique);

//clone an object using the spread operator.
console.log("clone an object using the spread operator");
const originalUser = {
  name: "viswa",
  role: "Developer",
  skills: {
    primary: "JavaScript",
    secondary: "Python"
  }
};console.log("Before  Cloning:");
for( let key in originalUser){
    console.log(key,":",originalUser[key]);
}
const cloned={...originalUser};
cloned.name="vamsi";
console.log("Orginal Data:",originalUser.name);
console.log("Cloned Data:",cloned.name);
console.log("\n");
console.log("Promoted User Data:");
const promotedUser={
    ...originalUser,
    role:"Senior Developer",
    Active:true
};
console.log(promotedUser);
cloned.skills.primary="TypeScript";
console.log(originalUser.skills.primary);
console.log("\n");

//Create a function that accepts multiple arguments using rest parameters.
console.log("Create a function that accepts multiple arguments using rest parameters");
function calculateTotal(...prices){
    return prices.reduce((sum,price)=>sum+price,0);
}
console.log(calculateTotal(10,20,30));
console.log(calculateTotal(5,30,25,45,15));
console.log(calculateTotal());
function buildTeam(teamName,captain,...members){
    console.log("Team:",teamName);
    console.log("TeamLead:",captain);
    console.log("Team Members",members.join(","));
}
buildTeam("Developers","Vamsi","Viswa","Anand","Tarun","Shanmukh sri sai");
console.log("\n");

//Build examples demonstrating spread and rest operators together.
console.log("Build examples demonstrating spread and rest operators together");
function logAndFindMax(label, ...numbers) {
  console.log(label,":",numbers);
  return Math.max(...numbers);
}
console.log(logAndFindMax("Highest Score", 42, 89, 17, 95, 63));
const userAccount = {
  id: 501,
  username: "dev_vamsi",
  passwordHash: "x9f8a7b6",
  role: "editor"
};
function sanitizeUser(user) {
  const { passwordHash, ...safeUser } = user; 
  return { ...safeUser, sanitized: true };    
}
console.log(sanitizeUser(userAccount));
function rotateLeft(arr) {
  if (arr.length === 0) return [];
  const [first, ...remaining] = arr; 
  return [...remaining, first]; 
}
console.log(rotateLeft(["A", "B", "C", "D"]));