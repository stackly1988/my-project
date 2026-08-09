
Task 1

const collegeName = "Anna University";
let studentName = "pooja";
var studentAge = 20;

console.log("College Name:", collegeName);
console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);


 Task 2 

// Step 1: Create a variable named price using 'let' so it can be changed later
let price = 25000;

// Step 2: Change (reassign) the price to 27000
price = 27000;

// Step 3: Print the updated price to the console
console.log(price);


Task 3

// Earlier in your code:
let company = "Apple"; // Use 'let' instead of 'const'

// Line 8:
company = "Google"; // Remove 'const' here

// Line 8:
const secondCompany = "Google";


Task 4

// Task 4 Solutions

// 1. Standard information message
console.log("Login Successful");

// 2. Warning message (usually appears yellow in browser tools)
console.warn("Password is Weak");

// 3. Error message (usually appears red in browser tools)
console.error("Network Error"


Task 5

// 1. Your Name (String data type)
const myName = "Alex";

// 2. Your Age (Number data type)
const age = 25;

// 3. Are you a developer? (Boolean data type)
const isDeveloper = true;

// 4. An uninitialized variable (Undefined data type)
let unassignedVariable;

// 5. Print values and their data types
console.log("Name:", myName, "| Type:", typeof myName);
console.log("Age:", age, "| Type:", typeof age);
console.log("Is Developer:", isDeveloper, "| Type:", typeof isDeveloper);
console.log("Uninitialized:", unassignedVariable, "| Type:", typeof unassignedVariable);


Task 6

// 1. Create the array
const cart = ["Laptop", "Mouse", "Keyboard", "Headset", "Monitor"];

// 2. Print the requested items
console.log("First product:", cart[0]);        // Laptop
console.log("Third product:", cart[2]);        // Keyboard
console.log("Last product:", cart[cart.length - 1]); // Monitor


Task 7

// Step 1: Create an array with 6 favorite movies
const favoriteMovies = [
  "Inception",         // Index 0 (1st movie)
  "The Dark Knight",   // Index 1 (2nd movie)
  "Interstellar",      // Index 2 (3rd movie)
  "Spirited Away",     // Index 3 (4th movie)
  "Pulp Fiction",      // Index 4 (5th movie)
  "The Matrix"         // Index 5 (6th / Last movie)
];

// Step 2: Print the requested movies
console.log("2nd movie:", favoriteMovies[1]);
console.log("5th movie:", favoriteMovies[4]);
console.log("Last movie:", favoriteMovies[favoriteMovies.length - 1]);


Task 8

// 1. Create the Employee Object
const employee = {
  name: "Sarah Jenkins",
  age: 28,
  department: "Engineering",
  skills: ["JavaScript", "React", "Node.js"],
  salary: 75000
};

// 2. Print the requested properties
console.log("Name:", employee.name);
console.log("Department:", employee.department);
console.log("First Skill:", employee.skills[0]); // Accessing the first item in the array (index 0)
console.log("Salary:", employee.salary);

 Task 9

// 1. Create the product object
const product = {
  productName: "Wireless Headphones",
  brand: "SoundPulse",
  price: 89.99,
  colors: ["Black", "Silver", "Midnight Blue"]
};

// 2. Print the required details to the console
console.log("Brand:", product.brand);
console.log("Price:", product.price);
console.log("Second Color:", product.colors[1]);


 Task 10

// Task 10 - Arithmetic Calculator

// Step 1: Take two numbers
let num1 = 10;
let num2 = 3;

// Step 2: Perform operations and print every result
console.log("Addition (+):", num1 + num2);
console.log("Subtraction (-):", num1 - num2);
console.log("Multiplication (*):", num1 * num2);
console.log("Division (/):", num1 / num2);
console.log("Modulus (%):", num1 % num2);
console.log("Exponent (**):", num1 ** num2)

 Task 11

let a = 5;
console.log("Initial value:", a); // Prints 5

// 1. Post-increment (a++)
console.log("Value returned by a++:", a++); // Prints 5 (increments 'a' to 6 AFTER printing)
console.log("Current value of a:", a);       // Prints 6

// 2. Pre-increment (++a)
console.log("Value returned by ++a:", ++a); // Increments 'a' to 7 BEFORE printing, so prints 7
console.log("Current value of a:", a);       // Prints 7

// 3. Post-decrement (a--)
console.log("Value returned by a--:", a--); // Prints 7 (decrements 'a' to 6 AFTER printing)
console.log("Current value of a:", a);       // Prints 6

// 4. Pre-decrement (--a)
console.log("Value returned by --a:", --a); // Decrements 'a' to 5 BEFORE printing, so prints 5
console.log("Current value of a:", a);       // Prints 5


Task 12

let a = 10;
let b = a++;
let c = ++b;

console.log(a); // Output: 11
console.log(b); // Output: 11
console.log(c); // Output: 11


 Task 13

let x = 7;
let y = --x;
let z = y++;

console.log(x);
console.log(y);
console.log(z);


 Task 14

// Create the school object
const school = {
  schoolName: "Greenwood High",
  principal: "Dr. Sarah Adams",
  totalStudents: 850,
  classes: ["Grade 9", "Grade 10", "Grade 11", "Grade 12"]
};

// Print the required values
console.log("School Name:", school.schoolName);
console.log("Principal:", school.principal);

// Access the last item in the array using length - 1
const lastClass = school.classes[school.classes.length - 1];
console.log("Last Class:", lastClass);


 Task 15

// 1. Create an array with 8 grocery items
const groceryList = [
  "Apples",      // Index 0 (First)
  "Milk",        // Index 1
  "Bread",       // Index 2
  "Eggs",        // Index 3 (Fourth)
  "Chicken",     // Index 4
  "Rice",        // Index 5
  "Cheese",      // Index 6
  "Bananas"      // Index 7 (Last)
];

// 2. Print the First item (index 0)
console.log("First item:", groceryList[0]);

// 3. Print the Fourth item (index 3)
console.log("Fourth item:", groceryList[3]);

// 4. Print the Last item
console.log("Last item:", groceryList[groceryList.length - 1]);


 Task 16

// 1. Declare variables with appropriate values
let username = "Alex";
let email = "alex@example.com";
let age = 25;
let isPremium = true;

// 2. Print each value and its datatype using typeof
console.log("Username:", username, "-", typeof username);
console.log("Email:", email, "-", typeof email);
console.log("Age:", age, "-", typeof age);
console.log("IsPremium:", isPremium, "-", typeof isPremium);


Task 17

// ==========================================
// 1. DECLARATIONS
// ==========================================
var name = "Alice";
let age = 25;
const country = "India";

// ==========================================
// 2. REASSIGNMENT
// ==========================================
name = "Bob";       // Allowed
age = 26;          // Allowed
// country = "USA"; // ERROR: TypeError: Assignment to constant variable.

// ==========================================
// 3. REDECLARATION (in the same scope)
// ==========================================
var name = "Charlie"; // Allowed
// let age = 30;      // ERROR: SyntaxError: Identifier 'age' has already been declared
// const country = "UK"; // ERROR: SyntaxError: Identifier 'country' has already been declared



 Task 18

let tamil = 85;
let english = 90;
let maths = 95;

let total = tamil + english + maths;
let average = total / 3;

console.log("Total:", total);
console.log("Average:", average);

 Task 19

let company = {
  employees: ["Arun", "Priya", "Kumar"],
  location: "Chennai",
  foundedYear: 2015,
  ceo: "Ramesh"
};

console.log("CEO:", company.ceo);
console.log("Location:", company.location);
console.log("First Employee:", company.employees[0]);



Task 20

// Task 20 - Mini Profile

let profile = {
  name: "Venkat",
  city: "Salem",
  hobbies: ["Reading", "Cricket", "Music"],
  age: 21
};

console.log("Name:", profile.name);
console.log("Second Hobby:", profile.hobbies[1]);
console.log("Age:", profile.age);












