//Print a hollow square pattern.
console.log("Print a hollow square pattern.");
function hollowsquare(n){
    for(let row=0;row<n;row++){
        let line="";
        for(let col=0;col<n;col++){
            if(row===0||row===n-1||col===0||col===n-1){
                line+="* ";
            }else{
                line+="  ";
            }
        }console.log(line);
    }
}
hollowsquare(6); 
console.log("\n"); 

//Print a number triangle.
console.log("Print a number triangle.");
function numbertriangle(n) {
  for (let row = 1; row <= n; row++) {
    let line = " ";
        for (let space = 1; space <= n - row; space++) {
        line += " ";
        }
        for (let num = 1; num <= row; num++) {
        line += row + " ";
        }
    console.log(line);
  }
}
numbertriangle(3);
console.log("\n");


//Print Floyd's Triangle.
console.log("Print Floyd's Triangle.");
function floydsTriangle(n){
  let count=1; 
  for(let row=1;row<=n;row++){
    let line="";
    for(let col=1;col<=row;col++){
      line+=count+ " ";
      count++; 
    }
    console.log(line);
  }
}
floydsTriangle(5);
console.log("\n");

//Print a diamond star pattern.
console.log("Print a diamond star pattern.");
function diamondPattern(n){
  for(let row=1;row<=n;row++){
    let line="";
    for(let s=1;s<=n-row;s++){
      line+=" ";
    }
    for(let star=1;star<=row;star++) {
      line += "* ";
    }
    console.log(line);
  }
  for(let row =n-1;row>=1;row--){
    let line="";
    for(let s=1;s <=n-row;s++){
      line += " ";
    }
    for(let star=1;star<=row;star++){
      line += "* ";
    }
    console.log(line);
  }
}
diamondPattern(4);
console.log("\n");


//Using function to find the largest of three numbers
function largest(a,b,c){
    if(a>b && a>c){
        console.log(a,"is biggest");
    }else if(b>a && b>c){
        console.log(b,"is biggest");
    }else{
        console.log(c,"is biggest");
    }
}
largest(12,35,40);
console.log("\n");

//Write a function to check whether a number is prime.
console.log("Prime number using Functions");
function prime(n){
    if(n>1){
        for(let i=2;i<=n;i++){ 
            if(n%i===0){
                if(i===n){
                    console.log(n, "is a prime number");
                }else{
                    console.log(n, "is not a prime number");
                }
                break; 
            }
        }
    } else {
        console.log(n, "is not a prime number");
    }
}
prime(1); 
prime(2);
prime(7); 
prime(9);
console.log("\n");

//Write a function to calculate the factorial of a number.
function factorial(f) {
  if(f<0) {
    console.log("Factorial is not defined for negative numbers");
  } else {
    let result=1;
    for(let i =1;i<=f;i++){
      result=result*i; 
    }
    console.log(f+"!=",result);
  }
}
factorial(5);
factorial(2); 
console.log("\n");

//Write a function to reverse a number.
console.log("function to reverse a number.");
function reverse(r){
    rev=0;
    while(r>0){
        digit=r%10;
        rev=rev*10+digit;
        r=Math.floor(r/10);
    }console.log("The Reversed number is:",rev);
}
reverse(136);

//Write a function to check whether a number is a palindrome.
function palindrome(p){
    let o=p;
    let rev1=0;
    while(p>0){
        digit=p%10;
        rev1=rev1*10+digit;
        p=Math.floor(p/10);
}if(o===rev1){
    console.log(o,"is a palindrome");
}else{
    console.log(o,"is not a palindrome")
}
}
palindrome(121);
console.log("\n");