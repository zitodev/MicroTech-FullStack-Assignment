const studentName1 = "Azuama Odinaka Maximus";
const city = "Asaba";
let age = 20;
console.log(`My name is ${studentName1}. I am ${age} years old and I live in ${city}.`);
age = 21;
console.log(`My name is ${studentName1}. I am ${age} years old and I live in ${city}.`);
console.log(typeof studentName1);
console.log(typeof city);
console.log(typeof age);


//Part 1 
const studentName = "Azuama Odinaka Maximus";
let weeklyAllowance = 1000;
let transportCost = 200;
let foodCost = 700;
let airtimeCost = 100;

//Part 2
let totalExpenses = transportCost + foodCost + airtimeCost;
let remainingAllowance = weeklyAllowance - totalExpenses;
let dailyFoodCost = foodCost / 7;
let monthlyAllowance = weeklyAllowance * 4;
let dailyAllowance = weeklyAllowance / 7;
let transportCostSquared = transportCost ** 2;

//Part 3
weeklyAllowance += 1000; // Increase weekly allowance by 1000
foodCost -= 300; // Decrease food cost by 300
weeklyAllowance *= 2; // Double the weekly allowance
remainingAllowance /= 2; // Halve the remaining allowance
monthlyAllowance %= 3; // Get the remainder of monthly allowance divided by 3
dailyAllowance **= 2; // Square the daily allowance

//Part 4
console.log(`Student Name: ${studentName}, Total Expenses: ${totalExpenses}, Remaining Allowance: ${remainingAllowance}`);
console.warn(`Your balance is low. You have only ${remainingAllowance} left for the week.`);
console.error(`Error: Your expenses have exceeded your allowance. You are over by ${Math.abs(remainingAllowance)}.`);

//Part 5
foodCost = 6000; // Update food cost to 6000
console.log(`Updated Food Cost: ${foodCost}`);


console.log("....assignment 1 Greeting Function...." )
function greet(name){
    return `Welcome ${name} to my class`
}
console.log(greet("Paul"))

console.log("....assignment 2 Checking for even number...") 
function isEven(n){
    return (n % 2 == 0) ?  `true ${n} is even number` : `false ${n} is not even number`
}
console.log(isEven(7))
console.log(isEven(6))

console.log("....assignment 3 Getting the Total...") 
function calculateTotal(price, quantity){
    return total = price * quantity;
}
console.log(`The Total is: ${calculateTotal(7, 2)}`)

console.log("....assignment 4 using arrow function...") 
const isEvenArrow = (n) => {
    return (n % 2 == 0) ?  `true ${n} is even number` : `false ${n} is not even number`
}
console.log(isEvenArrow(7))
console.log(isEvenArrow(6))

console.log("....assignment 5 Greeting that Loop three names...") 
 function greeting(name){
    console.log(`Welcome ${name}`)
 }
 const names = ["Eniola", "Taiwo", "John"];
 for(let name of names){
    greeting(name)
 }


 function palindrome(str) {
    let reversedStr = str.split('');
    console.log(reversedStr);
    reversedStr = reversedStr.reverse();
    console.log(reversedStr)
    let revvedStr = reversedStr.join('');
    console.log(revvedStr);
    return str === revvedStr;
  }
  console.log(palindrome("man"));
  
//  [ "r" "a" "c" "e" "c" "a" "r" ]

