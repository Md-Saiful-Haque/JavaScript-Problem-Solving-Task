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
console.log(palindrome("saiful"));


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


