// Problem 1: Reverse a String

function reverseString(str) {
    return str.split('').reverse().join('')
}

console.log(reverseString("hello"))


// Problem 2: Count Vowels in a String

function countVowels(str) {
    const vowels = "aieouAIEOU"
    let count = 0

    for (let vowel of str) {
        if (vowels.includes(vowel)) {
            count++
        }
    }

    return count
}

console.log(countVowels("programming"))


// Problem 3: Check for Palindrome

function palindrome(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}

console.log(palindrome("madam"));
console.log(palindrome("hello"));


// Problem 4: Find the Maximum Number

function findMaxVale(arr) {

    let maximum = arr[0];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > maximum) {
            maximum = arr[i];
        }
    }

    return maximum
}

console.log(findMaxVale([5, 1, 9, 3]))


// Problem 5: Remove Duplicates from an Array

function removeDuplicates(arr) {
    const uniqueArray = [];
    for (let num of arr) {
        if (!uniqueArray.includes(num)) {
            uniqueArray.push(num);
        }
    }
    return uniqueArray;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]))



// Problem 6: Sum of All Numbers in an Array

function sumArrayNum(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}

console.log(sumArrayNum([1, 2, 3, 4]))


// Problem 7: Find Even Numbers in an Array

function findEvenNumbers(arr) {
    const evenNumbers = [];
    for (let num of arr) {
        if (num % 2 === 0) {
            evenNumbers.push(num);
        }
    }
    return evenNumbers;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]))


// Problem 8: Capitalize First Letter of Each Word

function capitalizeLetters(str) {
    let words = str.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let capitalized = word[0].toUpperCase() + word.slice(1);
        result.push(capitalized);
    }
    return result.join(" ");
}


console.log(capitalizeLetters("hello world")); 


// Problem 9: Find the Factorial of a Number

function factorial(number) {
    let result = 1;

    for (let i = 1; i <= number; i++) {
        result *= i;
    }
    return result;
}


console.log(factorial(5)); 


// Problem 10: PingPong Challenge

function pingPong() {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
}

pingPong()
