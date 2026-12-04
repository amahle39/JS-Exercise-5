// TODO: Create a multiline string using template literals
let name = "John";
let age = 30;
let course = "JavaScript";

let multilineString = `Hello, my name is ${name}.
I am ${age} years old.
I am currently learning ${course}.`;
let finalString = `${multilineString} I love learning JavaScript!`;

console.log(multilineString);

//TODO: Create a function that uses template literals for HTML generation
function generateHTML(name, age, course) {
    return `
        <div class="card">
            <h2>${name}</h2>
            <p>Age: ${age}</p>
            <p>Course: ${course}</p>
        </div>
    `;
}

console.log(generateHTML("Alice", 25, "JavaScript"));

// TODO: Convert regular functions to arrow functions

// Regular function
// function add(a, b) {
//     return a + b;
// }

// Arrow function
const add = (a, b) => a + b;

// Regular function
// function greet(name) {
//     return `Hello, ${name}!`;
// }

// Arrow function
const greet = (name) => `Hello, ${name}!`;

// Regular function with one parameter ,no brackets needed:
// function square(num)  {return num * num;}
// Arrow version:
const square = num => num * num;

console.log(add(5,3)); // Output: 8
console.log(greet("Bob")); // Output: Hello, Bob!
console.log(square(4)); // Output: 16

// TODO: Use arrow functions with array methods
let numbers = [1, 2, 3, 4, 5];

// map- double each number 
let doubledNumbers = numbers.map(num => num * 2);
console.log(doubledNumbers); // Output: [2, 4, 6, 8, 10]

// forEach- print each with template literals
numbers.forEach(num => console.log(`Number: ${num}`));

// reduce- sum all numbers
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(`Sum: ${sum}`); // Output: Sum: 15

// Extra: arrow function with template literal
let students = ["Alice", "Bob", "Charlie"];
let studentGreetings = students.map(student => `Hello, ${student}!`);
console.log(studentGreetings); // Output: ["Hello, Alice!", "Hello, Bo"Hello, Charlie!"]b!", 