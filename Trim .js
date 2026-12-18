trim() is used to remove either white spaces from the given string. This method returns a new string with removed white spaces. This method is called on a String object. This method doesn't accept any parameter.


let gfg = 'GFG   https://www.geeksforgeeks.org/javascript/javascript-string-trim-method/ ';
let geeks = 'stands-for-GeeksforGeeks';
​
// Storing new object of string
// with removed white spaces
let newGfg = gfg.trim();
​
// Old length
console.log(gfg.length);
​
// New length
console.log(newGfg.length)
