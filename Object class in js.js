class Dog {
    // Static (class) property
    static sound = "bark"; 
    
    // Instance property
    constructor(name) {
        this.name = name; 
    }
}

// Create objects
let dog1 = new Dog("Rayne");
let dog2 = new Dog("Buddy");

console.log(dog1.name);
console.log(dog2.name);
console.log(Dog.sound);
