The delete operator is a JavaScript operator, not an array method. It removes an object's property, but using it on an array element leaves a hole without changing the array's length.

let arr = [10, 20, 30];
delete arr[1];
console.log(arr); 
console.log(arr.length);
