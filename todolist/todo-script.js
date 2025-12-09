// Get references to the main DOM elements
const addTaskButton = document.getElementById('addtaskButton'); // The "Add Task" button
const taskInput = document.getElementById('Task-Input');        // The input field for the task name
const taskList = document.getElementById('tasklist');           // The <ul> where tasks will be listed
const taskDate = document.getElementById('taskday');            // The date input field

// When the page loads, load tasks from local storage and display them
window.onload = function () {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || []; // Get tasks or empty array
    savedTasks.forEach(task => {
        createTaskElement(task.text, task.date, task.completed); // Add each saved task to the list
    });
};

// Add a click event listener to the "Add Task" button
addTaskButton.addEventListener('click', addTask);

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();   // Get and trim the task name
    const taskdays = taskDate.value.trim();    // Get and trim the date

    // If either field is empty, alert the user
    if (taskText === "" || taskdays === "") {
        alert("Please enter a task and choose the date!");
        return;
    }

    // Create the task in the UI and save it to local storage
    createTaskElement(taskText, taskdays, false);
    saveTaskToLocalStorage(taskText, taskdays, false);

    // Clear the input fields
    taskInput.value = '';
    taskDate.value = '';
}

// Function to create a task element and add it to the list
function createTaskElement(text, date, completed) {
    const taskItem = document.createElement('li'); // Create a new list item
    taskItem.classList.add('task-item');           // Add a class for styling
    if (completed) taskItem.classList.add('completed'); // If completed, add class

    // Create the checkbox for marking as complete
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed; // Set checked state
    checkbox.addEventListener('click', () => {
        taskItem.classList.toggle('completed'); // Toggle completed style
        updateLocalStorage();                   // Update local storage
    });

    // Create the span for the task name
    const taskName = document.createElement('span');
    taskName.textContent = text;

    // Create the span for the date
    const taskDateSpan = document.createElement('span'); 
    taskDateSpan.textContent = date;
    taskDateSpan.style.marginLeft = '10px';
    taskDateSpan.style.color = 'gray';

    // Create the delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete-btn');
    deleteButton.addEventListener('click', () => {
        taskList.removeChild(taskItem); // Remove from UI
        updateLocalStorage();           // Update local storage
    });

    // Add all elements to the task item
    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskName);
    taskItem.appendChild(taskDateSpan);
    taskItem.appendChild(deleteButton);
    taskList.appendChild(taskItem); // Add the task item to the list
}

// Function to save a new task to local storage
function saveTaskToLocalStorage(text, date, completed) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || []; // Get existing tasks
    tasks.push({ text, date, completed });                         // Add new task
    localStorage.setItem('tasks', JSON.stringify(tasks));          // Save back to storage
}

// Function to update local storage after changes (complete/delete)
function updateLocalStorage() {
    const tasks = [];
    // For each task item in the UI, get its data and add to array
    document.querySelectorAll('.task-item').forEach(item => {
        const spans = item.querySelectorAll('span');
        const text = spans[0].textContent; // Task name
        const date = spans[1].textContent; // Task date
        const completed = item.classList.contains('completed'); // Completion status
        tasks.push({ text, date, completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks)); // Save updated tasks
}
