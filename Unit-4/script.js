// Read the two input values and return them as numbers.
function getNumbers() {
    const first = document.getElementById("firstNumber").value;
    const second = document.getElementById("secondNumber").value;

    if (first.trim() === "" || second.trim() === "") {
        showResult("Please enter both numbers.");
        return null;
    }
    return [Number(first), Number(second)];
}

// Display a message or calculation result on the webpage.
function showResult(value) {
    document.getElementById("result").textContent = "Result: " + value;
}

function addNumbers() {
    const numbers = getNumbers();
    if (numbers) showResult(numbers[0] + numbers[1]);
}

function subtractNumbers() {
    const numbers = getNumbers();
    if (numbers) showResult(numbers[0] - numbers[1]);
}

function multiplyNumbers() {
    const numbers = getNumbers();
    if (numbers) showResult(numbers[0] * numbers[1]);
}

function divideNumbers() {
    const numbers = getNumbers();
    if (!numbers) return;

    if (numbers[1] === 0) {
        showResult("Cannot divide by zero.");
    } else {
        showResult(numbers[0] / numbers[1]);
    }
}

// Attach a separate click event listener to each operation button.
document.getElementById("add").addEventListener("click", addNumbers);
document.getElementById("subtract").addEventListener("click", subtractNumbers);
document.getElementById("multiply").addEventListener("click", multiplyNumbers);
document.getElementById("divide").addEventListener("click", divideNumbers);
