const loginForm = document.getElementById("loginForm");
const nameInput = document.getElementById("name");
const numberInput = document.getElementById("number");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

function showError(input, message) {
  let error = input.nextElementSibling;
  if (!error || !error.classList.contains("error")) {
    error = document.createElement("div");
    error.className = "error";
    error.style.color = "red";
    error.style.fontSize = "12px";
    input.insertAdjacentElement("afterend", error);
  }
  error.textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(el => el.remove());
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  let valid = true;

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    valid = false;
  }
  if (numberInput.value.trim() === "") {
    showError(numberInput, "Number is required");
    valid = false;
  }
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    valid = false;
  }
  if (passwordInput.value.trim() === "") {
    showError(passwordInput, "Password is required");
    valid = false;
  }

  if (valid) {
    alert("Login successful!");
  }
});

const addTaskButton = document.getElementById("addTaskButton");
const taskInput = document.getElementById("task");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);

addTaskButton.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    saveTask(taskText);
    taskInput.value = "";
  } else {
    showTaskError("Task cannot be empty!");
  }
});

function addTask(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.onclick = () => {
    li.remove();
    removeTask(taskText);
  };

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => addTask(task));
}

function removeTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((task) => task !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTaskError(message) {
  let error = document.getElementById("taskError");
  if (!error) {
    error = document.createElement("div");
    error.id = "taskError";
    error.style.color = "red";
    error.style.fontSize = "12px";
    taskInput.insertAdjacentElement("afterend", error);
  }
  error.textContent = message;
}
