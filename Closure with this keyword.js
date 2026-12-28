function Person(name) {
    this.name = name;
    
    this.sayName = function () {
        console.log(this.name);
    };

    setTimeout(function () {
        console.log(this.name); 
        // In non-strict mode, this refers to the global object.
        // In strict mode, this is undefined.
    }.bind(this), 1000); 
    // Fix with bind
}

const G = new Person("GFG");
G.sayName();
