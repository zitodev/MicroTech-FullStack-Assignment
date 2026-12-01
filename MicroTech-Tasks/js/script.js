
// TASK 1: Select the h1 element
const heading = document.getElementById("changeText");

// TASK 2: Change the h1 text
heading.textContent = "DOM Manipulation Practical";


// TASK 3: Select all cards
const cards = document.querySelectorAll(".card");

// Loop through all cards and number them
cards.forEach((card, index) => {
    card.textContent = `Card ${index + 1}`;
});


// TASK 4: Add highlight class to the first card
cards[0].classList.add("highlight");


// TASK 5: CSS styling is defined in style.css


// TASK 6: Display the number of cards
console.log("Total cards:", cards.length);
