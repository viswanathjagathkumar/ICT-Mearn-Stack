// In javaScript array is a collection of data.
let array = ["Mango","Apple"];
console.log(array)
console.log(array[0])

array.push("banana")
console.log(array)
array.pop();
console.log(array)
array.shift();
console.log(array)
let lengthOfArray = array.length;
console.log(lengthOfArray)
// Array of objects
let MCABatchB = [
    {Name : "Abhinav",Rollno : 1},
    {Name : "Adel Abdulla",Rollno : 2},
    {Name : "Aadityan",Rollno : 3}
]

console.log(MCABatchB[0].Name)
console.log(`${MCABatchB[0].Name} from MCA A batch with roll no ${MCABatchB[0].Rollno}`)