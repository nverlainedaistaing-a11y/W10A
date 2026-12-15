function add_and_multiply(number1, number2) {
    let result = (number1 + number2) * 5;
    return result;
}

//testing the function for the 1st time
console.log(add_and_multiply(2, 3)); // Output: 25

//testing the function for the 2nd time
console.log(add_and_multiply(4, 5)); // Output: 45

//testing the function for the 3rd time
console.log(add_and_multiply(10, 20)); // Output: 150


/******* Checking the length of the string *******/
function check_string_length(text) {
    if (text.length > 10) {
        return true;
    }

    return false;
}
//testing the function for the 1st time
console.log(check_string_length("VerlaineDN")); // Output: false

//testing the function for the 2nd time
console.log(check_string_length("JavaScript is a PL")); // Output: true

//testing the function for the 3rd time
console.log(check_string_length("Development")); // Output: false

/**************Bonus: Find the first word starting with "ph"*****/ 
function find_ph_word(words) {
    let index = 0;

    while (index < words.length) {
        if (words[index].startsWith("ph")) {
            return words[index];
        }

        index++;
    }

    return undefined;
}

//testing the function for the 1st time
console.log(find_ph_word(["apple", "banana", "phone", "grape"])); // Output: phone

//testing the function for the 2nd time
console.log(find_ph_word(["cat", "dog", "elephant"])); // Output: undefined

//testing the function for the 3rd time
console.log(find_ph_word(["philosophy", "physics", "mathematics"])); // Output: philosophy