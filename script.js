
/* Basic page design */
body {
    font-family: Arial, sans-serif;
    background-color: #eef4ff;
    margin: 0;
    padding: 40px 20px;
}

/* Main app container */
.container {
    max-width: 500px;
    margin: 50px auto;
    background-color: white;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

/* Main heading */
h1 {
    color: #3656a8;
    text-align: center;
}

/* Description */
p {
    color: #777;
    text-align: center;
}

/* Input and button area */
.input-area {
    display: flex;
    gap: 10px;
    margin-top: 25px;
}

/* Input box */
input {
    flex: 1;
    min-width: 0;
    padding: 12px;
    border: 1px solid #cbd5ef;
    border-radius: 8px;
    font-size: 15px;
}

/* Add button */
button {
    background-color: #6b63c9;
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    cursor: pointer;
}

/* Button hover effect */
button:hover {
    background-color: #5148a8;
}

/* Task list */
ul {
    list-style: none;
    padding: 0;
    margin-top: 25px;
}

/* Individual task */
li {
    background-color: #f3f5ff;
    padding: 12px;
    margin-bottom: 10px;
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

/* Completed task */
.completed {
    text-decoration: line-through;
    color: gray;
}

/* Delete button */
.delete-btn {
    background-color: #e76b7b;
    padding: 7px 12px;
}

/* Task details */
li div {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

li p {
    text-align: left;
    margin: 0;
    font-size: 13px;
}

/* Completed status */
.status-completed {
    color: green;
    font-weight: bold;
}

/* Pending status */
.status-pending {
    color: #356ac3;
    font-weight: bold;
}

/* Overdue status */
.status-overdue {
    color: #e63946;
    font-weight: bold;
}

/* Make task text clickable */
li span {
    cursor: pointer;
}

/* Completion and deadline status */
.status-completed {
    color: #168447;
    font-weight: bold;
}

.status-pending {
    color: #356ac3;
    font-weight: bold;
}

.status-overdue {
    color: #e63946;
    font-weight: bold;
}

/* Task details spacing */
li div {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

li p {
    text-align: left;
    margin: 0;
    font-size: 13px;
}

/* Clickable task name */
li span {
    cursor: pointer;
}
.task-instruction {
    font-size: 14px;
    color: #6b7280;
    background-color: #f1f4ff;
    padding: 12px;
    border-radius: 10px;
    margin: 15px 0 25px;
    line-height: 1.6;
}
