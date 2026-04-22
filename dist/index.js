"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let message = "Hello, TypeScript! welcome back to JavaScript";
console.log(message);
// concepts of typescript
let isBeginner = true;
let total = 0;
let name = "Noe";
let sentence = `My name is ${name}
I am a beginner in TypeScript`;
console.log(sentence);
let list1 = [1, 2, 3];
let list2 = [1, 2, 3];
// using a tupule 
let person1 = ['Chris', 22];
// an enum 
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
;
let c = Color.Green;
console.log(c);
// the any type 
// used when expecting a third party value input and you're not sure the type the third party is sending, use any 
let randonValue = 10;
randonValue = true;
randonValue = 'Noe';
let myVariable = 10;
function hasName(obj) {
    return !!obj && typeof obj === "object" && "name" in obj;
}
if (hasName(myVariable)) {
    console.log(myVariable.name);
}
// (myVariable as string).toUpperCase()
// type inference 
let a;
a = 10;
a = true;
let b = 20;
// b = true;
// union of types
let multitype;
multitype = 20;
multitype = true;
// typescript functions or functions in typescript 
function add(num1, num2 = 5) {
    if (num2)
        return num1 + num2;
    else
        return num1;
}
console.log(add(2, 4));
function fullName(person) {
    console.log(`${person.firstName} ${person.lastName}`);
}
let p = {
    firstName: 'John',
    lastName: 'Doe'
};
fullName(p);
// class and objects modifiers in typescript 
class Employee {
    employeeName;
    constructor(name) {
        this.employeeName = name;
    }
    greet() {
        console.log(`hello ${this.employeeName}`);
    }
}
let employee1 = new Employee('Noe');
console.log(employee1.employeeName);
employee1.greet();
class Manager extends Employee {
    constructor(managerName) {
        super(managerName);
    }
    delegateWork() {
        console.log(`Manager delegating tasks`);
    }
}
let manager1 = new Manager('John');
manager1.delegateWork();
manager1.greet();
console.log(manager1.employeeName);
// Access modifiers in typescript
// public, private, protected
//# sourceMappingURL=index.js.map