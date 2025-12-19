                                                                                                                     // File: js/app.js
// File: js/app.js
// Student: مهى محمد عادل صفدي (12325591)

// ===== DOM =====
const f = document.getElementById("task-form");
const i = document.getElementById("task-input");
const s = document.getElementById("status");
const l = document.getElementById("task-list");

// ===== STATUS =====
const setStatus = (msg, err = false) => {
  s.textContent = msg || "";
  s.style.color = err ? "#d9363e" : "#666";
};

// ===== LOAD TASKS =====
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

const save = () => localStorage.setItem("tasks", JSON.stringify(tasks));

const render = () => {
  l.innerHTML = "";
  tasks.forEach(t => addDOM(t));
};

document.addEventListener("DOMContentLoaded", render);

// ===== ADD TASK =====
f.addEventListener("submit", e => {
  e.preventDefault();
  const title = i.value.trim();
  if (!title) return;

  const t = { id: Date.now(), title };
  tasks.push(t);
  save();
  addDOM(t);
  i.value = "";
  setStatus("Task added");
});

// ===== RENDER + DELETE =====
function addDOM(t) {
  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-title";
  span.textContent = t.title;

  const del = document.createElement("button");
  del.className = "task-delete";
  del.textContent = "Delete";

  del.addEventListener("click", () => {
    if (!confirm("Delete this task?")) return;
    tasks = tasks.filter(x => x.id !== t.id);
    save();
    li.remove();
    setStatus("Task deleted");
  });

  li.appendChild(span);
  li.appendChild(del);
  l.appendChild(li);
}
