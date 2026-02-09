// Add 2 numbers
function add(a,b){
    let c = a + b;
    console.log(`The sum is ${c}`);
}
let p = add(2,3);
//Arrow function

const arrowAdd = (a,b) => {

    console.log(a+b);

}
arrowAdd(2,2);

const fullName = (fname,lname) => {
    console.log(`My name is ${fname} ${lname}`)
}
fullName("Adel","Abdulla")