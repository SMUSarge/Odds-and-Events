/**
 * Number Bank Application
 * Manages a collection of numbers and renders them to the DOM.
 *
 * Provides functions to add and retrieve numbers from the bank.
 * Renders the current state of the number bank to the DOM.
 * Interacts with the user through a form to add numbers to the bank.
 * Manages the internal state of the number bank.
 * Provides a simple interface for interacting with the number bank.
 *
 *
 */
//State arrays for storing numbers

const evenNumber = [];
const oddNumber = [];
const number = [];

//******************   Components     *************************************

const $form = document.createElement("form");
$form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData($form);
  const num = parseInt(data.get("numberInput"), 10);
  number.push(num);
  $form.reset();
  render();
});

// **************************************************************************
const $app = document.querySelector("#app");
$app.innerHTML = "<h1>Odds and Events</h1>";

document.body.appendChild($form);
$form.innerHTML = `<label>Add a number:</label>
  <input type="number" id="numberInput" name="numberInput" required />
  <button type="submit">Add Number</button><button type="button" id="sort1Button">Sort 1</button><button type="button" id="sortAllButton">Sort All</button>
`;

//**************************   Number Bank Containers / Divs    ************************************* */
const bankHeader = document.createElement("h3");
bankHeader.textContent = "Number Bank";
document.body.appendChild(bankHeader);
const numBank = document.createElement("div");
numBank.id = "numBank";
document.body.appendChild(numBank);
const evenHeader = document.createElement("h3");
evenHeader.textContent = "Even Numbers";
document.body.appendChild(evenHeader);

const evenContainer = document.createElement("div");
evenContainer.id = "evenNumbers";
document.body.appendChild(evenContainer);
const oddHeader = document.createElement("h3");
oddHeader.textContent = "Odd Numbers";
document.body.appendChild(oddHeader);
const oddContainer = document.createElement("div");
oddContainer.id = "oddNumbers";
document.body.appendChild(oddContainer);

//**************************   Sorting Functions     ************************************* */
function sortNumbersAll() {
  evenNumber.length = 0;
  oddNumber.length = 0;
  for (const num of number) {
    if (num % 2 === 0) {
      evenNumber.push(num);
    } else {
      oddNumber.push(num);
    }
  }
}

function sortClickAll() {
  const $sortAll = document.getElementById("sortAllButton");
  $sortAll.addEventListener("click", () => {
    sortNumbersAll();
    render();
  });
  render();
}

function sort1() {
  const num = number.pop();
  if (num % 2 === 0) {
    evenNumber.push(num);
  } else {
    oddNumber.push(num);
  }
}
function sortClick1() {
  const $sort1 = document.getElementById("sort1Button");
  $sort1.addEventListener("click", () => {
    sort1();
    render();
  });
}
//**************************   Render Function     ************************************* */

function render() {
  const numBank = document.getElementById("numBank");
  if (numBank) numBank.textContent = number.join(", ");
  const evenContainer = document.getElementById("evenNumbers");
  const oddContainer = document.getElementById("oddNumbers");
  if (evenContainer) evenContainer.textContent = evenNumber.join(", ");
  if (oddContainer) oddContainer.textContent = oddNumber.join(", ");
}
render();
const $sort1Button = document.getElementById("sort1Button");
$sort1Button.addEventListener("click", () => {
  sortClick1();
});
const $sortAllButton = document.getElementById("sortAllButton");
$sortAllButton.addEventListener("click", () => {
  number.sort((a, b) => a - b);
  evenNumber.sort((a, b) => a - b);
  oddNumber.sort((a, b) => a - b);
  render();
});
