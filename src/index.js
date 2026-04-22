const STR1 = "Racecar";

function palindromeChecker(string) {
    const stringWithoutGaps = string.replace(/\W/g, "").toLowerCase();

    let startString = 0;
    let endString = stringWithoutGaps.length - 1;

    while (startString < endString) {
        if (stringWithoutGaps[startString] !== stringWithoutGaps[endString]) {
            return false;
        }
        startString++;
        endString--;
    }

    return true;
}

const result1 = palindromeChecker(STR1);
console.log(`Palindrome: ${result1}`);

const STR2 = "Listen";
const STR3 = "Silent";

function anagramChecker(string1, string2) {
    const string1WithoutGaps = string1.replace(/\W/g, "").toLowerCase();
    const string2WithoutGaps = string2.replace(/\W/g, "").toLowerCase();

    let charCount = {};

    for (const char of string1WithoutGaps) {
        if (charCount[char]) {
            charCount[char]++;
        } else {
            charCount[char] = 1;
        }
    }

    for (const char of string2WithoutGaps) {
        if (!charCount[char]) {
            return false;
        }
        charCount[char]--;
    }

    for (const key in charCount) {
        if (charCount[key] !== 0) {
            return false;
        }
    }

    return true;
}

const result2 = anagramChecker(STR2, STR3);
console.log(`Anagram: ${result2}`);