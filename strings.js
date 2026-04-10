// let secret = "Javascript";
// for(let i = 0; i < secret.length; i+= 3) {
// console.log(secret[i]);
// }

// let firstName = "Amina";
// let lastName = "Okonkwo";
// let fullName = `${lastName} ${firstName}`;
// console.log(fullName);

// let food = "Jollof";

// console.log(food.slice(0, 4));

// let order = "I want to eat Rice and Beans"
// console.log(order.includes("Beans"));
// let newOrder = order.replace("Beans", "Plantain")
// console.log(`${newOrder}`)

// let order = "I want to eat RICE and BEANS"
// console.log(order.includes("beans"));
// let newOrder = order.replace("beans", "plantain")
// console.log(`${newOrder.toLowerCase()}`);


// let order = "i want RICE and bEAnS";
// let setOrderCase = order.toLowerCase(order);
// console.log(setOrderCase.includes('beans'));


// let greeting = "Hello, this is adesina"

// if (greeting.toLowerCase() === "hello, this is adesina") {
//     console.log("That's right");    
// } else {
//     console.log("Wrong case"); 
// }

// let rawInput = "     Akande Adesina      ";
// console.log(rawInput.trim());
// console.log(rawInput.trimStart());
// console.log(rawInput.trimEnd());

// let email = "akandesamad@gmail.com";
// console.log(email.indexOf("xyz"));

// let bio = "I am a backend developer"
// console.log(bio.includes("am"));


// let sentence = "We are learning JavaScript";
// console.log(sentence.startsWith('We'));
// console.log(sentence.endsWith('JavaScript'));

// let fullName = "Amina Okonkwo";
// console.log(fullName.slice(0, 9));
// console.log(fullName.slice(10));
// console.log(fullName.slice(0, 9));
// console.log(fullName.substring(0, 9));

// let word = "JavaScript";
// console.log(word.slice(-4));
// console.log(word.substring(-4));


// let message = " I love to be love because love is life ";
// console.log(message.replace("love", "like"));
// console.log(message.replaceAll("love", "like"));


// let phone = "0801020304056789";
// console.log(phone.replace("56789", "*****"));
// console.log(phone.replaceAll("0", "*"));

// let courses = "HTML, CSS, JavaScript, Python";
// let courseList = courses.split(",");
// console.log(courseList);

// let sentence = "Backend development is fun";
// console.log(sentence.split(" "));

// console.log("Esther".split("E"));

// let id = "15"
// console.log(id.padStart(6, "-"));
// console.log(id.padEnd(6, "&"));

// let card = "8765"
// console.log(card.padStart(16, "*"));
// console.log(card.padEnd(16, "*"))

// let star = "*";
// console.log(star.repeat(100));

// let line = "-";
// console.log(line.repeat(50));







// let email = "     User@Example.Com     ";
// console.log(email.trim().toLowerCase());

// let sentence = "The quick brown fox jumps over the lazy dog"
// console.log(sentence.indexOf("fox"));


// let pass = "12345"
// console.log(pass.padStart(10, "*"));

// let word = "Backend"
// console.log(word.slice(4));

// let tweet = "I love Java. Java is great."

// console.log(tweet.replaceAll("Java", "JavaScript"));

// To join an array
const colors = "red, green, yellow, blue";
comma = colors.split(",");
console.log(comma);

let join = comma.join(" - ")
console.log(join);

// To search for a particular string after it has been splitted 
const url = "/api/v1/users";
const slash = url.split("/")
console.log(slash[2]);

// Another example
const date = "2026-03-27";
const splitDate = date.split("-");
console.log(splitDate[5]);


const email = "test@school.edu";
let getUserName = email.split("@");
console.log(getUserName[0])