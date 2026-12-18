trimEnd() removes white space from the end of a string. The value of the string is not modified in any manner, including any white-space present before the string.

// Define a string variable 
let str = "Soul  ";
​
// Output the original value of the string 'str'
console.log(str);
​
// Use the trimEnd() method to remove trailing whitespace from the string 'str'
let part = str.trimEnd();
​
// Output the resulting string after removing trailing whitespace
console.log(part);
