// Creating a class
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    displayInfo() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Creating an object
const student1 = new Student("Rahul", 20);

// Calling method
student1.displayInfo();
