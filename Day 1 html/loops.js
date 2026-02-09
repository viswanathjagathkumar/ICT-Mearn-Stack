// for(let i=1;i<=10;i++){
//     console.log(i)
 //-------------------------------   
// }
//While loop
// let i=0
// while( i<=10){
// console.log(i)
// i++
// }
//--------------------------------
// Find the sum of the array
// let num = [1,2,3,4,5]
// let sum = 0;
// let lofA = num.length
// for(let i=0;i<lofA;i++){
    
//     sum += num[i];
// }
// console.log(sum);
// console.log(lofA);
//===============================
// count the even number of the array

let numbers = [10,15,20,25,30]
let arrlen = numbers.length
let count = 0
for(let i=0;i<arrlen;i++){
    if(numbers[i] % 2 == 0){
         count++
    }
}
console.log(count);

