//Exporting multiple Variables
const name="Vamsi";
const age=21;
//Exporting multiple Functions
function greet(name){
    return "Hello"+name;
}
function add1(a,b){
    return a+b;
}
function mult(a,b){
    return a*b;
}
module.exports={
    name: name,
    age:age,
    greet:greet,
    add1:add1,
    mult:mult
};