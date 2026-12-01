console.log("....assignment 1....")
//square
 function square(num){
    return `The square of ${num} is ${num * num}`;
 }
 console.log(square(5))

 //cube
 function cube(num){
    return `The cube of ${num} is ${num * num * num}`;
 }
 console.log(cube(5))

 //power
 function power(num, exponent){
    return `The power of ${num} to the ${exponent} is ${Math.pow(num, exponent)}`;
 }
 console.log(power(5, 2))
 console.log(power(5, 3))

 //factorial
function factorial(num) {
    if (num === 0 || num === 1) {
        return 1;
    } else {
        return num * factorial(num - 1);
    }
}

console.log(`The factorial of 5 is ${factorial(5)}`);

 //square root
 function squareRoot(num){
    return `The square root of ${num} is ${Math.sqrt(num)}`;
 }
 console.log(squareRoot(25))

 //percentage
 function percentage(num, total){
    return `The percentage of ${num} out of ${total} is ${(num / total) * 100}%`;
 }
 console.log(percentage(25, 100));

 //area of circle
 function areaOfCircle(radius){
    return `The area of the circle with radius ${radius} is ${Math.PI * radius * radius}`;
 }
 console.log(areaOfCircle(5));

 //perimeter of rectangle
 function perimeterOfRectangle(length, width){
    return `The perimeter of the rectangle with length ${length} and width ${width} is ${2 * (length + width)}`;
 }
 console.log(perimeterOfRectangle(5, 3));

 //is prime
 function isPrime(num){
    if(num <= 1){
        return false;
    }
    for(let i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0){
            return `The number ${num} is not prime`;
        }
    }
    return `The number ${num} is prime`;
 }
 console.log(isPrime(7));

 //quadratic equation
console.log("....Quadratic Formula....")
function solveQuadratic(a, b, c) {
    let decriminate = (b * b) - ( 4 * a * c)
    if(decriminate < 0){
        return "No root value"
    }else if(decriminate >= 0){
        let firstAnswer = (-b + Math.sqrt(decriminate)) / (2 * a)
        let secondAnswer = (-b - Math.sqrt(decriminate)) / (2 * a)
        console.log(`First result: ${firstAnswer}`);
        console.log(`Second result: ${secondAnswer}`);
    }else{
        console.log("Complex root")
    }
}
solveQuadratic(1, -5, 6)

//fizzbuzz
console.log("....assignment 2 FizzBuzz....")
for(let i = 1; i <= 30; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz")
    }
    else if(i % 3 === 0) {
        console.log("Fizz")
    }
    else if(i % 5 === 0) {
        console.log("Buzz")
    }
    else{
        console.log(i)
    }
}

//sum of numbers
console.log("....assignment 3 Sum of numbers....")
function sumTo(n){
    let sum = 0;
    for(let num = 1; num <= n; num++){
         sum += num
        
    }
    return `The sum of numbers from 1 to ${n} is ${sum}`;
}
console.log(sumTo(5))

//count vowels
console.log("....assignment 4 Count Vowels....")
function countVowels(word){
    let vowel = ["a", "e", "i", "o", "u"];
    let count = 0;
    for(let i = 0; i < word.length; i++){
        let char = word[i].toLowerCase();
        if(vowel.includes(char)){
            count++;
        }
    }
    return `The number of vowels in "${word}" is ${count}`;
}
console.log(countVowels("Azuama Odinaka Maximus"))

//array methods
console.log("....assignment 5 Array Methods....")
const basket = ["apple", "banana", "mango"];
console.log(`basket.push("orange"): ${basket.push("orange")}`)
console.log(`basket.pop(): ${basket.pop()}`)
console.log(`basket.shift(): ${basket.shift()}`)
console.log(`basket.unshift("grape"): ${basket.unshift("grape")}`)
console.log(`basket.indexOf("mango"): ${basket.indexOf("mango")}`)
console.log(`basket.includes("kiwi"): ${basket.includes("kiwi")}`)
console.log(`basket.slice(1, 1): ${basket.slice(1, 1)}`)
console.log(`basket.join("-"): ${basket.join("-")}`)


//reverse word
console.log("....assignment 6 Reverse Word....")
function reverseWord(sentence){
    let splitWord = sentence.split(" ")
    console.log(`splitWord: ${splitWord}`)
    let revers =  splitWord.reverse()
    let joinWord = revers.join(" ")
    console.log(`The length of the sentence is: ${splitWord.length}`)
    return joinWord
   
}
console.log(reverseWord("Azuama Odinaka Maximus"))

//stats
console.log("....assignment 7 Stats....")
function stats(numbers){
    let sum = 0;
    let average = 0;
    let min = numbers[0];
    let max = numbers[0];
    for(let i = 0; i < numbers.length; i++){
        sum += numbers[i];
        if(numbers[i] < min){
            min = numbers[i];
        }
        if(numbers[i] > max){
            max = numbers[i];
        }
    }
    average = sum / numbers.length;
    console.log(`Sum: ${sum}`);
    console.log(`Average: ${average}`);
    console.log(`Min: ${min}`);
    console.log(`Max: ${max}`);
}
stats([4, 9, 2, 15, 7]);