// 1. Create a string variable using "2024-03-26",
// extract just the year differently, month and day separately using slice().

// let date = "2024-03-26";
// console.log(date.slice(0, 4)); 
// console.log(date.slice(5, 7));
// console.log(date.slice(8, 10)); 

// 2. Use substring() to extract the "example" separately and ".com" separately from "user@example.com". 

// let email = "user@example.com";
// console.log(email.substring(5, 12));
// console.log(email.substring(12, 16));

// 3. ⁠⁠Use slice() with a negative index to remove the last 4 characters from "filename.txt" and return just "filename".
// let file = "filename.txt";
// console.log(file.slice(0, -4));

// 4. "firstName:John;lastName:Doe;age:30", extract the value of lastName using slice() and indexOf().
// let names = "firstName:John;lastName:Doe;age:30";
// console.log(names.slice(24, 27));
// console.log(names.indexOf("Doe")); 

// 5. Replace the word "cat" with "dog" in "I have a cat and my cat is cute" using:
// 	∙	replace() 
// 	∙	replaceAll()
// What’s the difference?
// let sentence = "I have a cat and my cat is cute";
// console.log(sentence.replace("cat", "dog"));
// console.log(sentence.replaceAll("cat", "dog"));

// .replace is used to replace the first word attached to it, while replaceAll replaces all the words attached to it.

// 6. Split "2026-03-24" into an array of ["2026", "03", "24"] using split().
// let date = "2026-03-24"
// console.log(date.split("-"));

//   7. Given "   user input here   ", use trim() then toUpperCase() to produce "USER INPUT HERE". Write it as a single chained expression.
// let input = "    user input here    ";
// console.log(input.trim().toUpperCase());

// 8. Check if "  hello" starts with "hello". It returns false — fix it using trimStart() before calling startsWith().
// let check = "   hello";
// console.log(check.trimStart().startsWith("hello"));

// 9. function maskEmail(email) that masks the username part of an email, keeping only the first 2 characters visible
// let email = "user@example.com";
// function maskEmail(email) {
// let emailSlice = email.slice(0, -14);
// };
// console.log(maskEmail(email));

// 10. ⁠ Write a function maskPhone(phone) that formats a phone number string so only the middle digits show


// 11.  Given the messy string: "  ##Hello, World!!##  " Using trim(), replaceAll(), and replace(), produce the clean output:  Using trim(), replaceAll(), and replace(), produce the clean output: "Hello, World!!"
// let messyString = "   ##Hello, World!!##  ";
// let cleanWord = messyString.replace("#", " ").replaceAll("#", " ");
// console.log(cleanWord.trim());
// let messyString = "   ##Hello, World!!##  "
// console.log(messyString.trim().replaceAll("#", ""));


// let name = "firstName:John;lastName:Doe;age:30";
// console.log(name.indexOf("Doe"));
// console.log(name.indexOf(";age"));
// console.log(name.slice(24, 27));

// let email = "akandesamad@example.com";

// function maskEmail(email) {
// let atIndex = email.indexOf("@")
// let visibleStart = email.slice(0, 2)
// let domain = email.slice(atIndex)
// return `${visibleStart}*******${domain}`;
// }

// console.log(maskEmail(email));


// let phone = "09030871056";
// function maskPhone(phone) {
//     let start = phone.slice(0, 3);
//     let end = phone.slice(-2);

//     return `${start}*****${end}`;
// }

// console.log(maskPhone(phone));

let phone = "123";

function maskPhone(phone) {
    let start = phone.slice(0, 3);
    let end = phone.slice(-2);
    let maskedMiddle = "*".repeat(phone.length - 5);

    return `${start}${maskedMiddle}${end}`;
}

console.log(maskPhone(phone));



