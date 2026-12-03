//Type conversion and typeof
let priceText = "150";
let discount = 30;
let finalPrice = Number(priceText) - discount;
console.log("Final Price:", finalPrice);         
console.log("Type:", typeof finalPrice);

//string concatenation
let a="hello";
let b="world";
let c=a+b;
console.log(c);

//Type Coercion with arithmetic operators
let price="200";
let dis="14";
let Total=(Number(price)+(dis));
console.log(Total);
let sub=(Number(price)-(dis));
console.log(sub);
let mul=(Number(price)*(dis));
console.log(mul);
let div=(Number(price)/(dis));
console.log(div);
let dd=(Number(price)**(dis));
console.log(dd);


//Assignment Operators
let score = 10;
score += 5;  
console.log(score); 
score -= 3;   
console.log(score);
score *= 2;  
console.log(score);
score /= 4;   
console.log(score);
score %= 4;   
console.log(score);
score **= 3; 
console.log(score);
let greeting = "Hello, ";
greeting += "World!";
console.log(greeting); 

//Comparision Operators
console.log(10 == "10");  
console.log(10 === "10");
console.log(0 == false);  
console.log(0 === false);  
console.log(null == undefined); 
console.log(null === undefined); 
console.log(5>3);
console.log(10>=2);
console.log(20<=50);
console.log("cat"<"dog");
console.log("z">"a");


//logical Operators



