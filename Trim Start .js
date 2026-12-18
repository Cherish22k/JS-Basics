trimStart() removes whitespace from the beginning of a string. The value of the string is not modified in any manner, including any whitespace present after the string.

// Define a string variable 
let str = "  Soul";
​
// Output the original value of the string 
console.log(str);
​
// Use the trimStart() method to remove leading whitespace from the string 'str'
let part = str.trimStart();
​
// Output the resulting string after removing leading whitespace
console.log(part);
