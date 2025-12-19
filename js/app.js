                                                                                                                     // File: js/app.js
// File: js/app.js
// Student: مهى محمد عادل صفدي (12325591)

// ===== CONFIG =====
const stdId = "12325591";
const apiKey = "nYs43u5f1oGK9";
const apiBase = "https://portal.almasar101.com/assignment/api";

// ===== DOM =====
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const statusEl = document.getElementById("status");
const taskList = document.getElementById("task-list");

// ===== STATUS =====
function setStatus(msg, isError = false) {
  statusEl.textContent = msg || "";
  statusEl.style.color = isError ? "#d9363e" : "#666";
}

// ===== LOAD TASKS =====
document.addEventListener("DOMContentLoaded", async () => {
  setStatus("Loading tasks...");

  try {
    const res = await fetch(
      `${apiBase}/get.php?stdid=${stdId}&key=${apiKey}`
    );
    const data = await res.json();

    if (data.tasks) {
      data.tasks.forEach(task => addTaskToDOM(task));
      setStatus("");
    } else {
      setStatus("No tasks found");
    }
  } catch (err) {
    console.error(err);
    setStatus("Error loading tasks", true);
  }
});

// ===== ADD TASK =====
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = input.value.trim();
  if (!title) return;

  setStatus("Adding task...");

  try {
    const res = await fetch(
      `${apiBase}/add.php?stdid=${stdId}&key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      }
    );

    const data = await res.json();

    if (data.success) {
      addTaskToDOM(data.task);
      input.value = "";
      setStatus("Task added");
    } else {
      throw new Error();
    }
  } catch (err) {
    console.error(err);
    setStatus("Error adding task", true);
  }
});

// ===== RENDER + DELETE =====
function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.className = "task-item";

  const titleSpan = document.createElement("span");
  titleSpan.className = "task-title";
  titleSpan.textContent = task.title;

  const delBtn = document.createElement("button");
  delBtn.className = "task-delete";
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", async () => {
    if (!confirm("Delete this task?")) return;

    try {
      const res = await fetch(
        `${apiBase}/delete.php?stdid=${stdId}&key=${apiKey}&id=${task.id}`
      );
      const data = await res.json();

      if (data.success) {
        li.remove();
        setStatus("Task deleted");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error deleting task", true);
    }
  });

  li.appendChild(titleSpan);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}
