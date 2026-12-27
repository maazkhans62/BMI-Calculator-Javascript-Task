// 1. Age to Days
function ageToDays() {
  let age = document.getElementById("age").value;

  if (age === "" || age < 0) {
    document.getElementById("ageResult").innerText = "Invalid input: Age cannot be negative. Please enter a valid age.";
    return;
  }

  let days = age * 365;
  document.getElementById("ageResult").innerText = age + " years = " + days + " days";
}

// 2. Hours to Seconds
function hoursToSeconds() {
  let hours = document.getElementById("hours").value;

  if (hours === "" || hours < 0) {
    document.getElementById("hoursResult").innerText = "Invalid input: Hours cannot be negative. Please enter a valid number of hours.";
    return;
  }

  let seconds = hours * 3600;
  document.getElementById("hoursResult").innerText = hours + " hours = " + seconds + " seconds";
}

// 3A. Next number in array
function nextInArray() {
  let arr = [5, 10, 15, 20, 25];
  let num = Number(document.getElementById("arrayNum").value);
  let index = arr.indexOf(num);

  if (index === -1) {
    document.getElementById("arrayResult").innerText = "Number not found in array";
  } else if (index === arr.length - 1) {
    document.getElementById("arrayResult").innerText = "No next number";
  } else {
    document.getElementById("arrayResult").innerText = "Next number is " + arr[index + 1];
  }
}

// 3B. Next number of single value
function nextNumber() {
  let value = document.getElementById("singleNum").value;
  let num = Number(value);

  let decimalPlaces = 0;
  if (value.includes(".")) {
    decimalPlaces = value.split(".")[1].length;
  }

  let step = 1 / Math.pow(10, decimalPlaces);
  let next = (num + step).toFixed(decimalPlaces);
  document.getElementById("singleResult").innerText = "Next number is " + next;
}

// 4. Capitalize name
function capitalizeName() {
  let name = document.getElementById("name").value;
  let result = name[0].toUpperCase() + name.slice(1);
  document.getElementById("nameResult").innerText = result;
}

// 5. BMI
function calculateBMI() {
  let weight = document.getElementById("weight").value;
  let heightCm = document.getElementById("height").value;

  if (weight === "" || heightCm === "" || weight <= 0 || heightCm <= 0) {
    document.getElementById("bmiResult").innerText = "Invalid input: Weight and height must be greater than zero. Please enter valid values.";
    return;
  }

  let height = heightCm / 100;
  let bmi = weight / (height * height);
  document.getElementById("bmiResult").innerText = "Your BMI is " + bmi.toFixed(2);
}

// 6. Random array first and last
function randomArray() {
  let arr = [];
  for (let i = 0; i < 5; i++) {
    arr.push(Math.floor(Math.random() * 100) + 1);
  }
  document.getElementById("randomResult").innerText =
    "Array: [" + arr + "] First: " + arr[0] + " Last: " + arr[arr.length - 1];
}

// 7. Addition 
let firstBox = document.getElementById("firstNumber");
let secondBox = document.getElementById("secondNumber");
let resultBox = document.getElementById("result");

function addNumbers() {
  resultBox.value = parseInt(firstBox.value) + parseInt(secondBox.value);
}

firstBox.addEventListener("input", addNumbers);
secondBox.addEventListener("input", addNumbers);