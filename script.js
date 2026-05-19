let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();


// ADD TASK
function addTask() {

    let text = document
        .getElementById("taskInput")
        .value
        .trim();

    let date = document
        .getElementById("taskDate")
        .value;

    let category = document
        .getElementById("category")
        .value;

    let priority = document
        .getElementById("priority")
        .value;


    if(text === "") {

        alert("Please enter a task");

        return;
    }


    let task = {

        id: Date.now(),

        text,

        date,

        category,

        priority,

        completed: false
    };


    tasks.push(task);

    saveTasks();

    renderTasks();


    document.getElementById("taskInput").value = "";

    document.getElementById("taskDate").value = "";


    notify(text);
}


// RENDER TASKS
function renderTasks(filtered = tasks) {

    let container =
        document.getElementById("taskContainer");

    container.innerHTML = "";


    filtered.forEach(task => {

        let div = document.createElement("div");

        div.className =
            `task-card ${task.priority.toLowerCase()} ${task.completed ? 'completed' : ''}`;


        div.innerHTML = `

            <h3>${task.text}</h3>

            <p>📅 ${task.date || 'No Date'}</p>

            <p>📂 ${task.category}</p>

            <p>⚡ ${task.priority}</p>

            <div class="task-actions">

                <button class="done-btn"
                        onclick="toggleTask(${task.id})">

                    ${task.completed ? 'Undo' : 'Done'}

                </button>

                <button class="edit-btn"
                        onclick="editTask(${task.id})">

                    Edit

                </button>

                <button class="delete-btn"
                        onclick="deleteTask(${task.id})">

                    Delete

                </button>

            </div>
        `;


        container.appendChild(div);
    });


    updateStats();
}


// COMPLETE TASK
function toggleTask(id) {

    tasks = tasks.map(task => {

        if(task.id === id) {

            task.completed = !task.completed;
        }

        return task;
    });


    saveTasks();

    renderTasks();
}


// DELETE TASK
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();
}


// EDIT TASK
function editTask(id) {

    let updated = prompt("Edit task");

    if(!updated) return;


    tasks = tasks.map(task => {

        if(task.id === id) {

            task.text = updated;
        }

        return task;
    });


    saveTasks();

    renderTasks();
}


// SEARCH
function searchTasks() {

    let value =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase();


    let filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(value)
    );


    renderTasks(filtered);
}


// FILTER BY DATE
function filterByDate() {

    let selected =
        document.getElementById("calendarFilter")
        .value;


    let filtered = tasks.filter(task =>
        task.date.startsWith(selected)
    );


    renderTasks(filtered);
}


// FILTER CATEGORY
function filterCategory(category) {

    if(category === "All") {

        renderTasks();

        return;
    }


    let filtered = tasks.filter(task =>
        task.category === category
    );


    renderTasks(filtered);
}


// DARK MODE
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");
}


// SAVE
function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// UPDATE STATS
function updateStats() {

    document.getElementById("totalTasks")
        .innerText = tasks.length;


    document.getElementById("completedTasks")
        .innerText =
            tasks.filter(t => t.completed).length;


    document.getElementById("pendingTasks")
        .innerText =
            tasks.filter(t => !t.completed).length;
}


// NOTIFICATION
function notify(text) {

    if(Notification.permission === "granted") {

        new Notification(
            "Task Added",
            {
                body: text
            }
        );
    }
}


if(Notification.permission !== "granted") {

    Notification.requestPermission();
}


// MOBILE SIDEBAR
function toggleSidebar() {

    document
        .getElementById("sidebar")
        .classList
        .toggle("active");
}