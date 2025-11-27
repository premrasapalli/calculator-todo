/*************** Calculator ***************/
let display = document.getElementById("calc-display");

function press(value) {
    display.value += value;
}

function clearCalc() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/*************** To-Do List ***************/
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let tasks = [];

addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") return;

    const task = { id: Date.now(), text };
    tasks.push(task);

    renderTasks();
    taskInput.value = "";
});

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = task.text;

        const btn = document.createElement("button");
        btn.textContent = "X";

        btn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTasks();
        });

        li.appendChild(btn);
        taskList.appendChild(li);
    });
}

