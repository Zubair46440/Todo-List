const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = () => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTaskElement(task.text, task.completed, task.priority));
};

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(item => {
        tasks.push({
            text: item.querySelector("span").textContent,
            completed: item.classList.contains("completed"),
            priority: item.getAttribute("data-priority") || 'low'
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) {
        Swal.fire("Oops!", "Task cannot be empty.", "warning");
        return;
    }
    Swal.fire({
        title: 'Choose Priority',
        input: 'select',
        inputOptions: {
            low: 'Low',
            medium: 'Medium',
            high: 'High'
        },
        inputValue: 'low',
        showCancelButton: true,
    }).then(result => {
        if (result.isConfirmed) {
            createTaskElement(taskText, false, result.value);
            taskInput.value = "";
            saveTasks();
        }
    });
}

function createTaskElement(text, completed = false, priority = 'low') {
    const li = document.createElement("li");
    if (completed) li.classList.add("completed");
    li.setAttribute("data-priority", priority);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;
    checkbox.onchange = () => {
        li.classList.toggle("completed");
        saveTasks();
    };

    const span = document.createElement("span");
    span.textContent = text;

    const priorityTag = document.createElement("span");
    priorityTag.textContent = priority.charAt(0).toUpperCase() + priority.slice(1);
    priorityTag.className = `priority-tag ${priority}`;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏️";
    editBtn.onclick = () => {
        Swal.fire({
            title: "Edit Task",
            input: "text",
            inputValue: span.textContent,
            showCancelButton: true
        }).then(result => {
            if (result.isConfirmed && result.value.trim() !== "") {
                span.textContent = result.value.trim();
                saveTasks();
            }
        });
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.onclick = () => {
        li.remove();
        saveTasks();
    };

    actions.append(editBtn, deleteBtn);
    li.append(checkbox, span, priorityTag, actions);
    taskList.appendChild(li);
}
