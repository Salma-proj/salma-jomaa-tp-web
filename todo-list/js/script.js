const STORAGE_KEY = "esen-todo-tasks";
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const remaining = document.querySelector("#remaining");
const total = document.querySelector("#total");
const message = document.querySelector("#message");
let tasks = loadTasks();
let currentFilter = "all";
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function renderTasks() {
  taskList.replaceChildren();
  const visibleTasks = tasks.filter(
    (task) =>
      currentFilter === "all" ||
      (currentFilter === "active" && !task.done) ||
      (currentFilter === "done" && task.done)
  );
  if (visibleTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = tasks.length
      ? "Aucune tâche dans ce filtre."
      : "Aucune tâche pour le moment. Ajoutezen une !";
    taskList.append(empty);
  }
  visibleTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task${task.done ? " completed" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.id = `task-${task.id}`;
    checkbox.setAttribute("aria-label", `Terminer ${task.text}`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });
    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = task.text;
    const edit = document.createElement("button");
    edit.className = "edit";
    edit.type = "button";
    edit.textContent = "Modifier";
    edit.addEventListener("click", () => {
      const updated = prompt("Modifier la tâche :", task.text);
      if (updated === null) return;
      if (!updated.trim()) {
        message.textContent = "Une tâche ne peut pas être vide.";
        return;
      }
      task.text = updated.trim();
      saveTasks();
      renderTasks();
    });
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "Supprimer";
    remove.setAttribute("aria-label", `Supprimer ${task.text}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      renderTasks();
    });
    li.append(checkbox, label, edit, remove);
    taskList.append(li);
  });
  const left = tasks.filter((task) => !task.done).length;
  remaining.textContent = `${left} tâche${left > 1 ? "s" : ""} restante${
    left > 1 ? "s" : ""
  }`;
  total.textContent = `${tasks.length} au total`;
}
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    message.textContent = "Veuillez saisir une tâche avant de l'ajouter.";
    taskInput.focus();
    return;
  }
  tasks.push({ id: `${Date.now()}-${Math.random()}`, text, done: false });
  taskInput.value = "";
  message.textContent = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});
document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((item) => item.classList.toggle("active", item === button));
    renderTasks();
  });
});
document.querySelector("#clear-done").addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  renderTasks();
});
renderTasks();
