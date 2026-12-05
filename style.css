
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Get saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Get today's actual date
function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Display all tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const listItem = document.createElement("li");
        const taskDetails = document.createElement("div");

        // Display task name
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Display due date
        const dateText = document.createElement("p");
        dateText.textContent = task.dueDate
            ? "Due: " + task.dueDate
            : "No due date";

        // Display completion status separately
        const completionText = document.createElement("p");

        if (task.completed) {
            completionText.textContent = "Completion: Completed";
            completionText.className = "status-completed";
            taskText.classList.add("completed");
        } else {
            completionText.textContent = "Completion: Not Completed";
            completionText.className = "status-pending";
        }

        // Display deadline status
        const deadlineText = document.createElement("p");

        if (task.dueDate && getToday() > task.dueDate) {
            deadlineText.textContent = "Deadline: Overdue";
            deadlineText.className = "status-overdue";
        } else if (task.dueDate) {
            deadlineText.textContent = "Deadline: Pending";
            deadlineText.className = "status-pending";
        } else {
            deadlineText.textContent = "Deadline: Not Set";
            deadlineText.className = "status-pending";
        }

        // Display completion timing
        const timingText = document.createElement("p");

        if (task.completed) {

            if (task.completedAt && task.dueDate &&
                task.completedAt <= task.dueDate) {
                timingText.textContent = "Completed on time";
            } else if (task.completedAt && task.dueDate) {
                timingText.textContent = "Completed late";
            } else {
                timingText.textContent = "Completion date unavailable";
            }

            timingText.className = "status-completed";
        }

        // Click task name to complete or undo completion
        taskText.addEventListener("click", function() {

            task.completed = !task.completed;

            if (task.completed) {
                task.completedAt = getToday();
            } else {
                task.completedAt = null;
            }

            saveTasks();
        });

        // Create Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        // Delete selected task
        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
        });

        // Add details to task
        taskDetails.appendChild(taskText);
        taskDetails.appendChild(dateText);
        taskDetails.appendChild(completionText);
        taskDetails.appendChild(deadlineText);

        if (task.completed) {
            taskDetails.appendChild(timingText);
        }

        listItem.appendChild(taskDetails);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    });
}

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Add a new task
addButton.addEventListener("click", function() {

    const task = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if (task === "" || dueDate === "") {
        alert("Please enter a task and select a due date!");
        return;
    }

    if (dueDate < getToday()) {
        alert("Please select today or a future date!");
        return;
    }

    tasks.push({
        text: task,
        dueDate: dueDate,
        completed: false,
        completedAt: null
    });

    saveTasks();

    taskInput.value = "";
    dueDateInput.value = "";
});

// Display saved tasks when the page opens
displayTasks();
