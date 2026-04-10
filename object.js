// ARRAY MANIPULATION METHODS
// let queue = ["Alice", "Bob"];
// // queue.push("Chidi");
// // let removeFromQueue = queue.shift("Alice");
// queue.unshift("Boss");
// let person = queue.pop();
// console.log(queue);
// console.log(person);

// let user = {
//     firstName: "Adesina",
//     lastName: "Akande",
//     cohort: 6
// };

// let product = {
//     name: "Laptop",
//     price: 1200,
//     isAvailbale: true
// };
// console.log(product.price = 1000);
// console.log(product.price = 1000);
// console.log(product.isAvailbale = false);

// let cart = [
//     { name: "Laptop", price: 1000 },
//     { name: "Mouse", price: 25 },
//     { name: "Keyboard", price: 50 }
// ];

// let budgetItems = cart.filter((item) => {
//     return item.price < 60; 
// });

// console.log(budgetItems);

// // Object destructuring
// let name = {
//     username: 'samad', 
//     age: 35, 
//     city: 'Abidjan'
// };

// let { username, age } = name;

// console.log(username);
// console.log(name.username);

// // renaming with a colon
// let { username: userName } = name;
// console.log(userName);

// // exercise
// let laptop = {
//     brand: "Dell",
//     price: 800,
//     color: "Silver"
// };

// let { brand, price } = laptop;
// let { color : laptopColor } = laptop;
// console.log(brand)
// console.log(price);
// console.log(laptopColor)

// // SPREAD / EXPAND
// let basicLaptop = { brand: "Dell", price: 800 };

// let fullDetails = { ...basicLaptop, color: "Silver", ram: "16GB" };

// let updatedDetails = {...fullDetails, spec: "i7 processor" };

// console.log(updatedDetails); 

// // REST for collecting remaining properties
// let { brand, ...otherDetails } = fullDetails;

// console.log(brand);        
// console.log(otherDetails); 

// Exercise on spread and rest
// let user = {
//     username: "dev_samad",
//     email: "samad@tech.com",
//     role: "admin",
//     status: "active"
// };

// let updatedUser = { ...user, status: "inactive"}

// console.log(updatedUser);

// let { username, ...accountInfo } = updatedUser;
// console.log(username);
// console.log(accountInfo);


// Looping through Objects 
// Object.keys(user): Returns an array of just the keys (["username", "email", "role", "status"]).
// Object.values(user): Returns an array of just the values (["dev_samad", "samad@tech.com", "admin", "inactive"]).
// Object.entries(user): Returns an array of pairs (like [["username", "dev_samad"], ["email", "samad@tech.com"]]).
// let user = {
//     username: "dev_samad",
//     email: "samad@tech.com",
//     role: "admin",
//     status: "active"
// };

// let userKeys = Object.keys(user);
// let userValues = Object.values(user);
// console.log(userValues);

// userValues.forEach(userValue => console.log(userValue));


// Exercise on array operations
// let fruits = ["apple", "banana", "orange", "grape"];
// let orangeIndex = fruits.indexOf("orange");
// let checkExistence = fruits.includes("mango");
// let removeBanana = fruits.splice(1, 1)
// console.log(orangeIndex);
// console.log(checkExistence);
// console.log(removeBanana);

// let users = [
//     { id: 1, name: "Samad" },
//     { id: 2, name: "John" },
//     { id: 3, name: "Jane" }
// ];

// let activeUser = users.find(user => user.id === 2);
// let usersLength = users.length;
// console.log(activeUser);
// console.log(usersLength);



// ERROR HANDLING
let userExists = false;

try {
    if (userExists === false) {
        // We manually create an error here
        throw new Error("User not found in database!"); 
    }
    console.log("Welcome back!");
} catch (error) {
    // This is where we handle the "User not found" alarm
    console.log("Error Name: " + error.name);
    console.log("Message: " + error.message);
}






























































































// //question 1:using the map method , create a new array where each number is doubled
// const numbers = [1, 2, 3, 4, 5];
// let doubledNumbers = numbers.map(num => num * 2);
// console.log(doubledNumbers);

// //question 2 :return scores greater than or equal to 300
// const scores = [250, 300, 350, 200, 400 , 180 , 160];
// let highScores = scores.filter(score => score >= 300);
// console.log(highScores);

// //question 3 : get me sum of all items in the array
// const sumArray = [2000, 3000, 400, 100, 600];
// let totalSum = 0;
// for (const num of sumArray) {
//   totalSum += num;
// }
// console.log(totalSum); 

// //question 4 : add "green" to the end of the array and remove "red" from the array
// const colors = ["blue", "yellow" ,"red"];
// colors.push("green");
// colors.splice(colors.indexOf("red"), 1);
// console.log(colors);