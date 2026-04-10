// try {
//     let result = 10/0;
//     console.log(result);
//     undefinedFunction();
// } catch (error) {
//     console.log("An error occurred:");
//     console.log(error.message);
// }

// console.log("The program continues here.");

// try {
//     console.log(age.length);
// } catch (error) {
//     console.log("An error occurred: " + error.message + " " + error.name + " " +  error.stack);
// }


    function loadUserData(userId) {
        console.log("Starting to load data...");
        try {
            if (!userId.startsWith("BAD")) {
                throw new Error("User ID must start with BAD");
        } console.log("Data loaded successfully for user: " + userId);
        } catch (error) {
            console.log("Error loading user data: " + error.message);
        } finally {
            console.log("Finished attempting to load user data.");
        }
    }