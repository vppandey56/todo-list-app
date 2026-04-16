let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ✅ Task Counter Function
function updateTaskCount() {
  const count = tasks.length;
  document.getElementById("taskCount").innerText = count;
}

// Render tasks
function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // If editing mode
    if (task.editing) {
      const input = document.createElement("input");
      input.value = task.text;

      // Auto focus
      setTimeout(() => input.focus(), 0);

      // Enter + Escape
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          saveEdit(index, input.value);
        }
        if (e.key === "Escape") {
          cancelEdit(index);
        }
      });

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.onclick = () => saveEdit(index, input.value);

      const cancelBtn = document.createElement("button");
      cancelBtn.textContent = "Cancel";
      cancelBtn.onclick = () => cancelEdit(index);

      li.appendChild(input);
      li.appendChild(saveBtn);
      li.appendChild(cancelBtn);

    } else {
      const span = document.createElement("span");
      span.textContent = task.text;
      span.className = task.completed ? "completed" : "";
      span.onclick = () => toggleTask(index);

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "edit-btn";
      editBtn.onclick = () => startEdit(index);

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "X";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => deleteTask(index);

      li.appendChild(span);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
    }

    taskList.appendChild(li);
  });

  // ✅ Update counter here (single source of truth)
  updateTaskCount();
}

// Add task
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({ text: text, completed: false, editing: false });
  input.value = "";

  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Toggle complete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Start editing
function startEdit(index) {
  tasks[index].editing = true;
  renderTasks();
}

// Save edit
function saveEdit(index, newText) {
  const text = newText.trim();
  if (text === "") return;

  tasks[index].text = text;
  tasks[index].editing = false;

  saveTasks();
  renderTasks();
}

// Cancel edit
function cancelEdit(index) {
  tasks[index].editing = false;
  renderTasks();
}

// Handle Enter key
function handleAdd(event) {
  if (event.key === "Enter") {
    addTask();
  }
}

// Clear all tasks
function clearAllTasks() {
  if (tasks.length === 0) return;

  const confirmDelete = confirm("Are you sure you want to delete all tasks?");
  
  if (confirmDelete) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀️ Light Mode";
}

// Toggle Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  const btn = document.getElementById("themeBtn");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    btn.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    btn.textContent = "🌙 Dark Mode";
  }
}

// Initial render
renderTasks();