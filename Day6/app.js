//Extracting the last digit using modulus (%) and removing the last digit using division (/).
console.log("Extracting the last digit using modulus (%) and removing the last digit using division (/)");
let number=503;
let lastdigit=(number%10);
let remove=Math.floor(number/10);
console.log(lastdigit);
console.log(remove);
console.log("\n");

//Check whether a given number is prime.
console.log("Check whether a given number is prime.");
let prime=12;
if(prime>0){
    let num;
    for(num=2;num<prime;num++){
       if(prime%num===0){
            if(num===prime){
                console.log(prime,"is a prime number");
            }else{
                console.log(prime, "is not a prime number");
            }
            break;
       }
    }
}else{
    console.log(prime,"is not a prime number");   
}
console.log("\n");

//Print all prime numbers up to N
let N=100;
console.log("Print all prime numbers up to",N);
for(let prime1=2;prime1<=N;prime1++){
    let num1;
    for(num1=2;num1<=prime1;num1++){
       if(prime1%num1===0){ 
        break;
       }
    }
    if(num1===prime1){
        console.log(prime1);
    }
}
console.log("\n");

//Reverse a given number.
console.log("Reverse a given number");
let n=123;
let rev=0;
while(n>0){
    let digit=n%10;
    rev=(rev*10)+digit;
    n=Math.floor(n/10);
}
console.log("Reversed Number",rev);
console.log("\n");

//Check whether a number is a palindrome
console.log("Check whether a number is a palindrome");
let n1=121;
let o=n1;
let rev1=0;
while(n1>0){
    let digit1=n1%10;
    rev1=(rev1*10)+digit1;
    n1=Math.floor(n1/10);
}
if(o===rev1){
    console.log(o,"is a palindrome");
}else{
    console.log(o,"is not a palindrome");
}
console.log("\n");

//Calculate the sum of digits of a number.
console.log("Calculate the sum of digits of a number.");
let no=122346777;
let sum=0;
while(no>0){
    let lastdigit=no%10;
    sum=sum+lastdigit;
    no=Math.floor(no/10);
}console.log("The sum of the digits of a number is:",sum)
console.log("\n");

//Check whether a number is an Armstrong number.
console.log("Check whether a number is an Armstrong number.");
let numb=9474;
let store=numb;
let count=0;
let sum1=0;
let temp=numb;
while(temp>0){
    count++;
    temp=Math.floor(temp/10);    
}
while(numb>0){
    let ld=numb%10;
    sum1=sum1+(ld**count);
    numb=Math.floor(numb/10);
}
if(sum1===store){
    console.log(store,"is an amstrong number");
}else{
    console.log(store,"is not an amstrong number")
}console.log("\n");

//count the total number of a digits in an number
console.log("Counting the total number  of digits in a number");
let number1=124;
let temp1=number1;
let count1=0;
while(temp1>0){
        count1++;
        temp1=Math.floor(temp1/10);
    }
console.log("The Total digits in a number is",count1);
console.log("\n");

//Finding the largest and smallest digits in a number.
console.log("Find the largest and smallest digits in a number.");
let dig=3456;
let small=9;
let big=0;
while(dig>0){
    ld1=dig%10;
    if(ld1>big){
        big=ld1;
    }
    if(ld1<small){
        small=ld1;
   }dig=Math.floor(dig/10);
}
console.log(big,"is the biggest digit",small,"is the smallest number in the given number");
console.log("\n");

//Count the number of even and odd digits in a number.
console.log("Counting the number of even and odd digits in a number.");
let n2=125843361;
let evencount=0;
let oddcount=0;
while(n2>0){
    ld2=n2%10;
    if(ld2%2==0){
        evencount++;
    }else{
        oddcount++;
    }n2=Math.floor(n2/10);
}console.log("The number of Even Numbers in the given number is:",evencount);
console.log("The number of Odd Numbers in the given number is:",oddcount);
console.log("\n");

//Pattern Problems
//Print a right-angled star triangle
console.log("Print a right-angled star triangle");
let a=5;
for(let i1=1;i1<=a;i1++){
    let row="";
    for(let j=1;j<=i1;j++){
         row+="*";
    }console.log(row);
}console.log("\n");

//Print an inverted right-angled star triangle.
console.log("Print an inverted right-angled star triangle.");
let b=5;
for(let i2=1;i2<=b;i2++){
    let row1="";
    for(let j1=1;j1<=b-i2+1;j1++){
        row1+="*";
    }console.log(row1);
}console.log("\n");

//Print a pyramid of stars.
console.log("Print a pyramid of stars.");
let x=5;
for (let i3=1;i3<=x;i3++){
    let row = "";
    for (let s=1;s<=x-i3;s++){
        row += " ";
    }
    for (let j2=1;j2<=2*i3-1;j2++){ 
        row += "*";
    }

    console.log(row);
}
console.log("\n");