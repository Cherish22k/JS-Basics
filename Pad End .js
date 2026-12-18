padEnd() pad a string with another string until it reaches the given length. The padding is applied from the right end of the string.

// Define a string variable 
let stone = "Soul";
​
// Use the padEnd() method to add padding characters
//" Power" to the end of the string 'stone' 
stone = stone.padEnd(10, " Power");
​
// Output the resulting string after padding
console.log(stone);
