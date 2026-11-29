// WebLab JavaScript: simple functions, events and DOM manipulation.

function showRegistration() {
  var name = document.getElementById("studentName").value;
  var email = document.getElementById("studentEmail").value;
  var result = document.getElementById("registrationResult");

  if (name == "" || email == "") {
    result.textContent = "Please enter your name and email first.";
  } else {
    result.textContent = "Thanks, " + name + "! This is a demonstration only.";
  }
}

function changeText() {
  document.getElementById("domExample").textContent =
    "The text has been changed using JavaScript!";
}

function validateForm() {
  var name = document.getElementById("fullName").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;
  var message = document.getElementById("validationMessage");

  if (name == "" || email == "" || password == "") {
    message.textContent = "Please fill in all the fields.";
  } else if (password.length < 8) {
    message.textContent = "Password must contain at least 8 characters.";
  } else {
    message.textContent = "Your form details are valid for this demonstration.";
  }
  return false;
}

function addTask() {
  var taskInput = document.getElementById("todoInput");
  var taskList = document.getElementById("todoList");
  var task = taskInput.value;

  if (task == "") {
    return;
  }

  var item = document.createElement("li");
  var taskText = document.createElement("span");
  var removeButton = document.createElement("button");

  taskText.textContent = task;
  removeButton.textContent = "Remove";
  removeButton.type = "button";

  removeButton.onclick = function () {
    taskList.removeChild(item);
  };

  item.appendChild(taskText);
  item.appendChild(removeButton);
  taskList.appendChild(item);
  taskInput.value = "";
}

function calculate(operation) {
  var firstText = document.getElementById("numberOne").value;
  var secondText = document.getElementById("numberTwo").value;
  var firstNumber = Number(firstText);
  var secondNumber = Number(secondText);
  var result;
  var output = document.getElementById("calculatorResult");

  if (firstText == "" || secondText == "") {
    output.textContent = "Please enter both numbers.";
  } else if (operation == "+") {
    result = firstNumber + secondNumber;
    output.textContent = "Result: " + result;
  } else if (operation == "-") {
    result = firstNumber - secondNumber;
    output.textContent = "Result: " + result;
  } else if (operation == "*") {
    result = firstNumber * secondNumber;
    output.textContent = "Result: " + result;
  } else if (operation == "/") {
    if (secondNumber == 0) {
      output.textContent = "Cannot divide by zero.";
    } else {
      result = firstNumber / secondNumber;
      output.textContent = "Result: " + result;
    }
  }
}
