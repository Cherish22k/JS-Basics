padStart() pad a string with another string until it reaches the given length. The padding is applied from the left end of the string.

// Define a string variable 
let stone = "Soul";
​
// Use the padStart() method to add padding characters "Mind "
//to the beginning of the string 'stone' 
stone = stone.padStart(9, "Mind ");
​
// Output the resulting string after padding
console.log(stone);
