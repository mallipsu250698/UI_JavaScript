//Print the occurence of each character in a string
   //input: 'entertainment'
   //output: { e:3 , n:2 , t: 3 ....}

let str = 'entertainment';
let countEach = {};

for (i = 0; i < str.length; i++) {
    let char = str[i];
    if(countEach[char] !== undefined){
        countEach[char]++;
    } else {
        countEach[char] = 1;
    }
}
console.log(countEach);


// 2. Print the character which is repeated max no of times
  // input: 'hello world'
 //  output : 'L'

let str1 = 'hello world';
let count = {};
let maxChar = '';
let maxCount = 0;

for (i=0; i < str1.length; i++) {
    let char1 = str1[i].toUpperCase();
    if(char1 !== ' ') {
        if(count[char1] === undefined) {
            count[char1] = 1;
        } else {
            count[char1] = count[char1] + 1;
        }

        if (count[char1] > maxCount) {
            maxCount = count[char1];
            maxChar = char1;
        }
    }
}

console.log(maxChar);


// 3. Swap The case for Each Character in a string 
 //  input: 'Hello World'
//   output: 'hELLO wORLD'

let str2 = 'Hello World';
let result = '';

for (i=0; i<str2.length; i++) {
    let char2 = str2[i];
    if(char2 === char2.toUpperCase()) {
        result +=char2.toLowerCase();
    } else {
        result += char2.toUpperCase();
    }
}

console.log(result);


// 4. Print the Abbreviation for a string
 //   input: 'Rabindra Nath Tagore'
  // output: 'R. N. tagore'


let str3 = 'Rabindra Nath Tagore';
let seperateWords = str3.split(' ');

let abbreviatedResult = seperateWords.map((words, index) => {
    if (index <seperateWords.length - 1){
        return words[0].toUpperCase() + '.';
    } else {
        return words.toLowerCase();
    }
}).join(' ');

console.log(abbreviatedResult);


//5. Shift the characters by the next character
 //  input:  'abcxyz'
// output: 'bcdyza'

let str4 = 'abcxyz'
let shifted = '';

for (i=0; i<str4.length; i++) {
    let char4 = str4[i];
    if (char4 === 'z') {
        shifted += 'a';
    } else {
        let nextCharCode = char4.charCodeAt(0) + 1;
        shifted += String.fromCharCode(nextCharCode);
    }

}
console.log(shifted);



//6. Ask user to enter a sequence of parantheses and validate 
  // input: '([{ }])'
 //  output : true

let input = prompt("enter a sequence");

function validateParantheses(s) {
    const pairs = {
        ')': '(',
        ']':'[',
        '}': '{'
    };
    const opens = ['(', '{', '['];
    const stack = [];
    
    for(const ch of s) {
        if (opens.includes(ch)){
            stack.push();
        } else if (pairs[ch]) {
            const last = stack.pop();
            if(last !== pairs[ch] ) return false;
        }
    }
    return stack.length === 0;
}

alert(validateParantheses(input))

//7. Ask user to enter a 3 letter word, print all the permutations using those 3 letters.
  //  input: 'ABC'
   // output: ABC , ACB , BCA, BAC ...
function permutate(word) {
    let result1 = [];
    if (word.length === 0) return [];
    if (word.length === 1) return [word];

    for (i=0;i<word.length-1; i++) {
        const currentChar = word[i];
        const remainingChars = word.slice(0,i) + word.slice(i+1);
        const remainingPermuation = permutate(remainingChars);

        for (let j = 0; j<remainingPermuation.length; j++){
            result.push(currentChar + remainingPermuations[j]);
        }
    }
    return result1;
}

let input1 = 'abc';
let permutations = permutate(input1);
console.log(permutations.join(', '));

//8. Ask user to enter a number and convert that to Roman value
 //  input:   9    12
  // output : IX   XII

function toRoman(num) {
    const values = [1000, 900,500,400,100,90,50,40,10,9,5,4,1];
    const romanSymbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];

    let result2 = [];

    for (let i = 0; i < values.length; i++) {
        while(num >= values[i]) {
            result2 += symbol[i];
            num -= values[i];

        }
    }
    return result2;

}
  
//9. Ask user to enter a roman string and convert that to integer value
 //  input:   IX    XII
  // output : 9     12
function fromRoman(roman) {
    const romanMap = {
        'I':1, 'V':5, 'X':10, 'L':50, 'C':100, 'D': 500, 'M': 1000};
    let result3 = 0;
    for (i=0; i<roman.lenght; i++) {
        const current = romanMap[roman[i]];
        const next = romanMap[roman[i+1]];

        if(current<next) {
            result3 += next-current;
            i++;
        } else {
            result3 += current;
        }

    }
    return result3;
}


//10. Ask user to enter a  string , and display in below format
//input: aaabbc
    //output : a3b2c1


function countCharacters(str5) {

    let result4 = '';
    let count = 1;

    for (let i =0; i <str5.lenght; i++){
        if(str5[i] === str[i+1]) {
            count++;
        } else {
            result += str5[i] + count;
            count = 1;
        }
    }
    return result;

}

console.log(countCharacters('aaabbc'));