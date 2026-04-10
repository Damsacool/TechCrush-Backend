function celebrateGoal() {
console.log("GOOOAAALLL!!!! SIIIIIII!");
} 

celebrateGoal();

function welcomeCustomer(name) {
console.log("Welcome to our shop " + name + "! What would you like to eat?");
}

welcomeCustomer("Kemi");
welcomeCustomer("Ibrahim");

function calculateDiscount(price, discount) {
return price - discount;
}

let finalPrice = calculateDiscount(50000, 2000);
console.log(finalPrice);

function getBonusAmount(salary, score) {

if (score >= 80) {
    return salary * 0.20;
} else if (score >= 50 && score <= 79) {
    return salary * 0.10; 
} else {
    return 0;
}
}
let score = 66;
let salary = 100000;
let bonus = getBonusAmount(salary, score);
console.log("Your bonus amount is: " + bonus);

// Arrow functions
const shout = (message) => {
    return message.toUpperCase();
    };
let call = shout("hello");
console.log(call);