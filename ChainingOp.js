// CHAINING OPERATOR ALLOWS SAFE ACCESS TO DEEPLY NESTED PROPERTIES WITHOUT THROWING ERRORS IS THE PROPERTY DOESN'T EXIST.

const obj = { name: "Aman", address: { city: "Delhi" } };
console.log(obj.address?.city);
console.log(obj.contact?.phone);
