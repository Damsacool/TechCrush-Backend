//  QUESTION 1
const numbers1 = [2, 4, 6, 8, 10];
numbers1.forEach((number) => {
    console.log(number * 2);  
})

// QUESTION 2
const names = ["Esther", "John", "Ada", "Mike"];
names.forEach((name) => {
    console.log(`Hello ${name}`);
})

// QUESTION 3
const numbers3 = [1, 2, 3, 4, 5];
let squaredNumber = numbers3.map((x) => {
    return x * x;
})
console.log(squaredNumber);

// QUESTION 4
const prices = [100, 200, 300];
const discountedPrice = prices.map((x) => {
    return x * 0.1;
})
console.log(discountedPrice);

// QUESTION 5
const numbers5 = [5, 12, 8, 20, 3];
let greaterNumbers = numbers5.filter((number) => {
    return number > 10;
})
console.log(greaterNumbers);

// QUESTION 6
const ages = [15, 22, 17, 30, 3];
let aboveAge = ages.filter((age) => {
    return age >= 18;
})
console.log(aboveAge);

// QUESTION 7 (BONUS QUESTION)
const numbers7 = [10, 15, 20, 25, 30];
let getGreaterNumbers = numbers7.filter((number) => {
    return number > 20;
}).map((x) => {
    return x * 2
})
console.log(getGreaterNumbers);
















// const students = ["Alice", "Bob", "Chidi"];

// students.forEach(student => {
//   console.log(`Welcome to the cohort, ${student}!`);
// });

// const prices = [100, 200, 300];

//     prices.forEach(price => {
//         console.log(`Price: ${price}`)
// })

// function formatCurrency(num) {
//   return `$${num}`
// }
// console.log(formatCurrency(100)); 

// const rawPrices = [100, 200, 300];

// const formattedPrices = rawPrices.map(formatCurrency);

// console.log(formattedPrices); 

// let fruits = ["mango", "apple", "berry"];

// fruits.forEach((fruit) => {
//     console.log(`I love eating ${fruit}`);
    
// })


// let prices = [100, 200, 300];
// let discountedPrices = prices.map((x) => {
//     return x - 10;
// })

// console.log(discountedPrices)

// let jambScores = [150, 210, 180, 300];
// let remedial = jambScores.filter((scores) => {
//     return scores <= 200;
//     })
// console.log(remedial)