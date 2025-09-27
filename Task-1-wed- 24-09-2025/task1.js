/**
 * 1. Sum Of Numbers
 *    Array: [5, 10, 15, 20, 15];
 * Task: Calculate the sum of all numbers using a loop or array methos.
 */
const numbers = [5, 10, 15, 20, 15];
const sum = numbers.reduce((a, b) => {
  return a + b;
}, 0);

console.log(`Sum of numbers (using array method) are: ${sum}`);
// using loop
let Sum = 0;
for (const number of numbers) {
  Sum += number;
}
console.log(`Sum of numbers(using loop) are: ${Sum}`);
console.log("============1====================");

/**
 * 2. Find Maximum and Minimum
 * Array = [12, 7, 22, 3, 18]
 * Task: Find the largest and smallest numbers in the array.
 */
const num = [12, 7, 22, 3, 18];
const maxNumber = Math.max(...num);
const minNumber = Math.min(...num);
console.log(`Maximum number: ${maxNumber} and Minimum number: ${minNumber}`);
console.log("=========================2=================");

/**
 * 3. Double each element
 * Array: [1, 2, 3, 4]
 * Task: Create new array with each element doubled using map().
 */
const Num = [1, 2, 3, 4];
console.log(`Doubled numbers are: ${Num.map((e) => e * 2)}`);
console.log("=============3==============");

/**
 * 4. Find odd numbers.
 * Array: [10, 15, 20, 25, 30]
 * Task: use filter() to get only the odd numbers.
 */
const Number = [10, 15, 20, 25, 30];
const findOddNum = Number.filter((num) => num % 2 !== 0);
console.log("Odd numbers are: " + findOddNum);
console.log("===============4.==============");

/**
 *  5. Use fill() & copyWithin()
 * Array: [1, 2, 3, 4, 5]
 * Task: 
 * 5.1 Use fill() to replaces indexes 1-3 with 9
 * 5.2    Use copyWithin() to copy tha last two elements to the start of the array.
 */

const numbers_fill = [1, 2, 3, 4, 5];
numbers_fill.fill(9, 1, 4);
console.log("Use fill() to replaces indexes 1-3 with 9 are: " + numbers_fill); 
const numbers_copy = [1, 2, 3, 4, 5];
numbers_copy.copyWithin(0, -2); 
console.log("Use copyWithin() to copy tha last two elements are: " + numbers_copy);
console.log("=======================5.==========");

//  Dom Questions: 
/**
 * 6. Log button Text on Click
 * Select all button elements
 * Task: Use for...of to add click listeners that log their text content 
 */
const buttons = document.querySelectorAll("button");
for (const button of buttons) {
    button.addEventListener("click", () => {
    console.log(`Button Clicked! Text: ${button.textContent}`);
  });
}

/**
 * 7. Highlight list items 
 * select all <li> elements
 * task: Use for of to add a css . highlight to all items.
 */
/**
 * And
 * 10. Collect text content into array
 * Select all li items
 * Tak: us for of to store all textCOntent in a new arrat log the array in the console.
 */
const listItems = document.querySelectorAll("li");
const texts = [];
for (const item of listItems) {
  item.classList.add("highlight");
   texts.push(item.textContent);
}
console.log(texts);
/**
 * 8. Count characters in paragraphs
 * select all p elements
 * Task use: use for of to log: "Paragraph X has Y characters."
 */
// Select all <p> elements
const paragraphs = document.querySelectorAll('p');

// Initialize index
let index = 1;

for (const paragraph of paragraphs) {
  const charCount = paragraph.textContent.length;
  console.log(`Paragraph ${index} has ${charCount} characters.`);
  paragraph.classList.add('counted');
  paragraph.textContent = `(${index}) ` + paragraph.textContent;

  index++;
}

/**
 * 9. Toggle Div Visibility
 * Select all div class toggle elements
 * Task: Use for of to toggle dsiplay:none/block when clicked.
 */
const toggleDivs = document.querySelectorAll('div.toggle');

for (const div of toggleDivs) {
  div.addEventListener('click', () => {
    if (div.style.display === 'none') {
      div.style.display = 'block';
    } else {
      div.style.display = 'none';
    }
  });
}


