replaceAll() returns a new string after replacing all the matches of a string with a specified string or a regular expression. The original string is left unchanged after this operation.

// Define a string variable 'str'
let str = "Mind, Power, Power, Soul";
​
// Use the replaceAll() method to replace all occurrences
//of "Power" with "Space" in the string 'str'
let part = str.replaceAll("Power", "Space");
​
// Output the resulting string after replacement
console.log(part);
